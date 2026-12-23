import { NextRequest, NextResponse } from "next/server";
import { getUniversityBySlug } from "@/lib/universities";
import { applyVote, getVotes } from "@/lib/vote-store";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug")?.trim().toLowerCase();
  if (!slug || !getUniversityBySlug(slug)) {
    return NextResponse.json({ error: "유효하지 않은 대학 식별자입니다." }, { status: 400 });
  }
  const counts = getVotes(slug);
  return NextResponse.json({ slug, ...counts, storage: "in-memory" });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      slug?: string;
      vote?: "up" | "down";
      prevVote?: "up" | "down" | null;
    };

    const slug = body.slug?.trim().toLowerCase();
    if (!slug || !getUniversityBySlug(slug)) {
      return NextResponse.json({ error: "유효하지 않은 대학 식별자입니다." }, { status: 400 });
    }
    if (body.vote !== "up" && body.vote !== "down") {
      return NextResponse.json({ error: "투표 값은 up 또는 down이어야 합니다." }, { status: 400 });
    }
    const prevVote =
      body.prevVote === "up" || body.prevVote === "down" ? body.prevVote : null;

    const counts = applyVote(slug, body.vote, prevVote);
    return NextResponse.json({
      slug,
      ...counts,
      userVote: prevVote === body.vote ? null : body.vote,
      storage: "in-memory",
    });
  } catch {
    return NextResponse.json({ error: "잘못된 요청 형식입니다." }, { status: 400 });
  }
}
