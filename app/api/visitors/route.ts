import { NextResponse } from "next/server";
import { getVisitorCounts } from "@/lib/visitors.ts";
import { isLikelyBot } from "@/lib/visitor-keys.ts";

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

/** Membaca statistik pengunjung tanpa menambah hitungan. */
export async function GET() {
  const outcome = await getVisitorCounts(false);
  return NextResponse.json(outcome, { headers: NO_STORE });
}

/** Mencatat 1 kunjungan (dibatasi 1x/hari per browser oleh klien) lalu mengembalikan statistik. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json(
      { status: "unavailable" },
      { status: 403, headers: NO_STORE },
    );
  }

  const countIt = !isLikelyBot(request.headers.get("user-agent"));
  const outcome = await getVisitorCounts(countIt);
  return NextResponse.json(outcome, { headers: NO_STORE });
}
