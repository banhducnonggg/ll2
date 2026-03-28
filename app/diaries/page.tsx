"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DIARIES_TAB_TOKEN_KEY } from "@/lib/diaries-tab";

type PostListItem = {
  id: string | number;
  slug: string;
  title: string;
  emoji?: string | null;
};

export default function Diaries() {
  const [posts, setPosts] = useState<PostListItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = sessionStorage.getItem(DIARIES_TAB_TOKEN_KEY);
    if (!token) return;

    let cancelled = false;
    (async () => {
      const res = await fetch("/api/diaries/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (cancelled) return;
      if (!res.ok) {
        setError("Không tải được danh sách.");
        return;
      }
      const data: unknown = await res.json();
      const list =
        typeof data === "object" &&
        data !== null &&
        "posts" in data &&
        Array.isArray((data as { posts: unknown }).posts)
          ? (data as { posts: PostListItem[] }).posts
          : [];
      setPosts(list);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center px-6">
        <p className="text-error">{error}</p>
      </div>
    );
  }

  if (posts === null) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <main className="relative mx-auto min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <p className="badge badge-outline badge-neutral mb-4 uppercase tracking-widest font-serif">
          Chia sẻ cùng nhau xíu nào
        </p>
        <h1 className="text-4xl md:text-5xl mb-16 font-bold text-primary">
          Ngày hôm nay của bạn nhà thế nào
        </h1>

        {posts.length === 0 ? (
          <p className="text-base-content/70 text-center w-full">
            Chưa có bài nào. Thêm bài trong /admin.
          </p>
        ) : (
          <ul className="gap-4 flex flex-col w-xs md:w-2xl">
            {posts.map((post) => (
              <li key={String(post.id)}>
                <Link
                  href={`/diaries/${post.slug}`}
                  className="flex items-center gap-2 rounded-box border border-primary/20 bg-base-100 px-4 py-3 text-left transition hover:border-primary/40 hover:bg-base-100/80"
                >
                  <span className="text-2xl leading-none" aria-hidden>
                    {post.emoji ?? ""}
                  </span>
                  <span className="font-medium text-base-content">
                    {post.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
