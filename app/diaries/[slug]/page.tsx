"use client";

import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { RichText } from "@payloadcms/richtext-lexical/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { DIARIES_TAB_TOKEN_KEY } from "@/lib/diaries-tab";

type Post = {
  id: string | number;
  slug: string;
  title: string;
  emoji?: string | null;
  content?: SerializedEditorState | null;
};

export default function DiaryPostPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const [post, setPost] = useState<Post | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    const token = sessionStorage.getItem(DIARIES_TAB_TOKEN_KEY);
    if (!token) return;

    let cancelled = false;
    (async () => {
      const res = await fetch(
        `/api/diaries/posts/${encodeURIComponent(slug)}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      if (cancelled) return;
      if (res.status === 404) {
        setNotFound(true);
        return;
      }
      if (!res.ok) {
        setError("Không tải được bài.");
        return;
      }
      const data: unknown = await res.json();
      const p =
        typeof data === "object" &&
        data !== null &&
        "post" in data &&
        typeof (data as { post: unknown }).post === "object" &&
        (data as { post: Post }).post !== null
          ? (data as { post: Post }).post
          : null;
      setPost(p);
    })();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (notFound) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center gap-4 px-6">
        <p className="text-base-content/80">Không tìm thấy bài.</p>
        <Link href="/diaries" className="btn btn-ghost btn-sm text-primary">
          ← Quay về nhật ký
        </Link>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center px-6">
        <p className="text-error">{error}</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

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
            {post.emoji ?? ""}
          </span>
          <h1 className="text-3xl font-bold text-primary md:text-4xl">
            {post.title}
          </h1>
        </header>

        {post.content ? (
          <div className="prose prose-lg prose-neutral max-w-none text-base-content [--tw-prose-body:text-base-content] [--tw-prose-headings:text-base-content] [--tw-prose-links:text-primary]">
            <RichText data={post.content as SerializedEditorState} />
          </div>
        ) : null}
      </article>
    </div>
  );
}
