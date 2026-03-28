import { NextResponse } from "next/server";
import { diariesAuthErrorResponse } from "@/lib/diaries-request-auth";
import { getPayloadClient } from "@/lib/payload-server";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(request: Request, { params }: Ctx) {
  const authErr = diariesAuthErrorResponse(request);
  if (authErr) return authErr;

  const { slug } = await params;
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  });

  const post = docs[0];
  if (!post) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ post });
}
