import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import {
  buildVisitorKeys,
  type VisitorCounts,
} from "./visitor-keys.ts";

export type VisitorOutcome =
  | { status: "ok"; counts: VisitorCounts; source: "upstash" | "local-file" }
  | { status: "unavailable" };

const LOCAL_FILE = path.join(process.cwd(), ".data", "visitors.json");

function getUpstashConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token || !/^https:\/\//i.test(url)) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function upstashPipeline(
  config: { url: string; token: string },
  commands: Array<Array<string>>,
): Promise<Array<{ result?: unknown }>> {
  const res = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error("upstash_error");
  return (await res.json()) as Array<{ result?: unknown }>;
}

function toCount(value: unknown): number {
  const n = Number(value ?? 0);
  return Number.isFinite(n) && n >= 0 ? n : 0;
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

/**
 * Membaca (dan opsional menambah) penghitung pengunjung.
 * - Produksi: Upstash Redis REST (env UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN).
 * - Pengembangan lokal tanpa Upstash: berkas `.data/visitors.json` (diabaikan Git).
 * - Produksi tanpa Upstash: `unavailable` (tidak menampilkan angka palsu).
 */
export async function getVisitorCounts(
  increment: boolean,
  now: Date = new Date(),
): Promise<VisitorOutcome> {
  const keys = buildVisitorKeys(now);
  const names = [keys.day, keys.month, keys.year, keys.total];
  const upstash = getUpstashConfig();

  try {
    if (upstash) {
      const commands = names.map((k) => [increment ? "INCR" : "GET", k]);
      const out = await upstashPipeline(upstash, commands);
      const [d, m, y, t] = out.map((o) => toCount(o.result));
      return {
        status: "ok",
        source: "upstash",
        counts: { today: d, month: m, year: y, total: t },
      };
    }

    if (process.env.NODE_ENV === "production") {
      return { status: "unavailable" };
    }

    const data = await readLocal();
    if (increment) {
      for (const k of names) data[k] = toCount(data[k]) + 1;
      await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
      await fs.writeFile(LOCAL_FILE, JSON.stringify(data), "utf-8");
    }
    return {
      status: "ok",
      source: "local-file",
      counts: {
        today: toCount(data[keys.day]),
        month: toCount(data[keys.month]),
        year: toCount(data[keys.year]),
        total: toCount(data[keys.total]),
      },
    };
  } catch {
    return { status: "unavailable" };
  }
}
