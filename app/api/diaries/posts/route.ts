import { NextResponse } from "next/server";
import { diariesAuthErrorResponse } from "@/lib/diaries-request-auth";
import { getPayloadClient } from "@/lib/payload-server";

export async function GET(request: Request) {
  const authErr = diariesAuthErrorResponse(request);
  if (authErr) return authErr;

  const payload = await getPayloadClient();
  const { docs: posts } = await payload.find({
    collection: "posts",
    sort: "-createdAt",
    limit: 100,
    depth: 0,
  });

  return NextResponse.json({ posts });
}
