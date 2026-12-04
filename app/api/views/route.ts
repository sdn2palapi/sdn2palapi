import { NextResponse } from "next/server";
import { isLikelyBot } from "@/lib/visitor-keys.ts";
import { isValidPostId, recordPostView } from "@/lib/post-views.ts";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" } as const;

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Mencatat 1 pembaca artikel (dibatasi 1x/hari per artikel per browser oleh klien). */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403, headers: NO_STORE });
  }

  let postId: unknown;
  try {
    postId = ((await request.json()) as { postId?: unknown }).postId;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers: NO_STORE });
  }

  if (!isValidPostId(postId)) {
    return NextResponse.json({ ok: false }, { status: 400, headers: NO_STORE });
  }

  if (isLikelyBot(request.headers.get("user-agent"))) {
    return NextResponse.json({ ok: true, counted: false }, { headers: NO_STORE });
  }

  const counted = await recordPostView(postId);
  return NextResponse.json({ ok: true, counted }, { headers: NO_STORE });
}
