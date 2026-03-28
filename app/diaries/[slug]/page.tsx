import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayloadClient } from "@/lib/payload-server";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function DiaryPostPage({ params }: Props) {
  const { slug } = await params;
  const payload = await getPayloadClient();
  const { docs } = await payload.find({
    collection: "posts",
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  });

  const post = docs[0];
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-base-200">
      <article className="mx-auto max-w-3xl px-6 py-16 md:py-20">
        <Link
          href="/diaries"
          className="mb-8 inline-block text-sm text-primary/80 hover:text-primary"
        >
          ← Quay về nhật ký
        </Link>

        <header className="mb-10 flex flex-wrap items-center gap-3">
          <span className="text-4xl leading-none" aria-hidden>
            {post.emoji}
          </span>
          <h1 className="text-3xl font-bold text-primary md:text-4xl">
            {post.title}
          </h1>
        </header>

        {post.content ? (
          <div className="prose prose-lg prose-neutral max-w-none text-base-content [--tw-prose-body:text-base-content] [--tw-prose-headings:text-base-content] [--tw-prose-links:text-primary]">
            <RichText data={post.content} />
          </div>
        ) : null}
      </article>
    </div>
  );
}
