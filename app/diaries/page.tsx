import Link from "next/link";
import { getPayloadClient } from "@/lib/payload-server";

export const dynamic = "force-dynamic";

export default async function Diaries() {
  const payload = await getPayloadClient();
  const { docs: posts } = await payload.find({
    collection: "posts",
    sort: "-createdAt",
    limit: 100,
    depth: 0,
  });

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
              <li key={post.id}>
                <Link
                  href={`/diaries/${post.slug}`}
                  className="flex items-center gap-2 rounded-box border border-primary/20 bg-base-100 px-4 py-3 text-left transition hover:border-primary/40 hover:bg-base-100/80"
                >
                  <span className="text-2xl leading-none" aria-hidden>
                    {post.emoji}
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
