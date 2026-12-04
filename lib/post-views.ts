import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

export interface PostViewEntry {
  id: string;
  views: number;
}

const POST_VIEWS_KEY = "views:posts";
const LOCAL_FILE = path.join(process.cwd(), ".data", "post-views.json");

export function isValidPostId(value: unknown): value is string {
  return typeof value === "string" && /^\d{1,19}$/.test(value);
}

function getUpstashConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || !/^https:\/\//i.test(url)) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function upstashCommand(
  config: { url: string; token: string },
  command: string[],
): Promise<unknown> {
  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error("upstash_error");
  return ((await res.json()) as { result?: unknown }).result;
}

async function readLocal(): Promise<Record<string, number>> {
  try {
    return JSON.parse(await fs.readFile(LOCAL_FILE, "utf-8")) as Record<
      string,
      number
    >;
  } catch {
    return {};
  }
}

/** Mencatat 1 pembaca untuk artikel tertentu. Gagal diam-diam bila penyimpanan tidak tersedia. */
export async function recordPostView(postId: string): Promise<boolean> {
  if (!isValidPostId(postId)) return false;

  try {
    const upstash = getUpstashConfig();
    if (upstash) {
      await upstashCommand(upstash, ["ZINCRBY", POST_VIEWS_KEY, "1", postId]);
      return true;
    }
    if (process.env.NODE_ENV === "production") return false;

    const data = await readLocal();
    data[postId] = (Number(data[postId]) || 0) + 1;
    await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
    await fs.writeFile(LOCAL_FILE, JSON.stringify(data), "utf-8");
    return true;
  } catch {
    return false;
  }
}

/** Mengambil artikel dengan pembaca terbanyak (urut menurun). */
export async function getTopViewedPosts(
  limit: number,
): Promise<PostViewEntry[]> {
  try {
    const upstash = getUpstashConfig();
    if (upstash) {
      const raw = await upstashCommand(upstash, [
        "ZREVRANGE",
        POST_VIEWS_KEY,
        "0",
        String(Math.max(0, limit - 1)),
        "WITHSCORES",
      ]);
      const flat = Array.isArray(raw) ? raw : [];
      const entries: PostViewEntry[] = [];
      for (let i = 0; i + 1 < flat.length; i += 2) {
        const id = String(flat[i]);
        const views = Number(flat[i + 1]);
        if (isValidPostId(id) && Number.isFinite(views) && views > 0) {
          entries.push({ id, views });
        }
      }
      return entries;
    }

    if (process.env.NODE_ENV === "production") return [];

    const data = await readLocal();
    return Object.entries(data)
      .map(([id, views]) => ({ id, views: Number(views) || 0 }))
      .filter((e) => isValidPostId(e.id) && e.views > 0)
      .sort((a, b) => b.views - a.views)
      .slice(0, limit);
  } catch {
    return [];
  }
}
