import { createHmac, timingSafeEqual } from "node:crypto";

export const DIARIES_SESSION_COOKIE = "diaries_session";

function authSecret(): string {
  return process.env.DIARIES_AUTH_SECRET ?? "dev-secret-change-in-production";
}

export function diariesSessionToken(): string {
  return createHmac("sha256", authSecret())
    .update("diaries-granted-v1")
    .digest("base64url");
}

function diariesPasswordCandidates(): string[] {
  const raw = process.env.DIARIES_PASSWORD ?? "cheapbong";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function verifyDiariesPassword(password: string): boolean {
  const candidates = diariesPasswordCandidates();
  if (candidates.length === 0) return false;

  const a = Buffer.from(password, "utf8");
  for (const expected of candidates) {
    const b = Buffer.from(expected, "utf8");
    if (a.length === b.length && timingSafeEqual(a, b)) {
      return true;
    }
  }
  return false;
}

export function isValidDiariesSession(value: string | undefined): boolean {
  if (!value) return false;
  const token = diariesSessionToken();
  const a = Buffer.from(value, "utf8");
  const b = Buffer.from(token, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
