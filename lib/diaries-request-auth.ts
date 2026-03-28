import { NextResponse } from "next/server";
import { isValidDiariesSession } from "@/lib/diaries-auth";

export function getDiariesBearerToken(request: Request): string | null {
  const h = request.headers.get("authorization");
  if (!h?.startsWith("Bearer ")) return null;
  const t = h.slice(7).trim();
  return t.length > 0 ? t : null;
}

/** Returns a 401 Response if unauthorized; otherwise null. */
export function diariesAuthErrorResponse(
  request: Request,
): NextResponse | null {
  const token = getDiariesBearerToken(request);
  if (!isValidDiariesSession(token ?? undefined)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
