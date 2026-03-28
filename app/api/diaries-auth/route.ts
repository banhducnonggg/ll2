import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  DIARIES_SESSION_COOKIE,
  diariesSessionToken,
  isValidDiariesSession,
  verifyDiariesPassword,
} from "@/lib/diaries-auth";
import { getDiariesBearerToken } from "@/lib/diaries-request-auth";

export async function GET(request: Request) {
  const token = getDiariesBearerToken(request);
  if (!isValidDiariesSession(token ?? undefined)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const password =
    typeof body === "object" &&
    body !== null &&
    "password" in body &&
    typeof (body as { password: unknown }).password === "string"
      ? (body as { password: string }).password
      : "";

  if (!verifyDiariesPassword(password)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    ok: true,
    token: diariesSessionToken(),
  });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.set(DIARIES_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/diaries",
    maxAge: 0,
  });
  return NextResponse.json({ ok: true });
}
