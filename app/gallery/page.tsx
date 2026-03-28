import Image from "next/image";

export const dynamic = "force-dynamic";

function shuffle<T>(arr: T[]) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

type GalleryImage = {
  src: string;
  width: number;
  height: number;
};

const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/gallery/1.webp", width: 2304, height: 1536 },
  { src: "/gallery/2.webp", width: 1536, height: 2048 },
  { src: "/gallery/3.webp", width: 1536, height: 2304 },
  { src: "/gallery/4.webp", width: 1536, height: 2304 },
  { src: "/gallery/5.webp", width: 1855, height: 1360 },
  { src: "/gallery/6.webp", width: 1080, height: 1920 },
  { src: "/gallery/7.webp", width: 2304, height: 1536 },
  { src: "/gallery/8.webp", width: 1536, height: 2168 },
  { src: "/gallery/9.webp", width: 1284, height: 2262 },
  { src: "/gallery/10.webp", width: 2304, height: 1536 },
];

export default function Gallery() {
  const images = shuffle(GALLERY_IMAGES);

  return (
    <div className="min-h-screen bg-base-200">
      <main className="relative mx-auto min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <p className="badge badge-outline badge-neutral mb-4 uppercase tracking-widest font-serif">
          đề cương kiểm tra bài cũ
        </p>
        <h1 className="text-4xl md:text-5xl mb-16 font-bold text-primary">
        Bài kiểm tra ngày kỷ niệm
        </h1>

        <section
          className="columns-1 md:columns-2 lg:columns-3 px-8 lg:px-16"
          style={{ columnGap: "1rem" }}
          aria-label="Random masonry gallery"
        >
          {images.map(({ src, width, height }, index) => (
            <figure
              key={src}
              className="mb-4 break-inside-avoid"
              style={{ breakInside: "avoid" as const }}
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={width}
                height={height}
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="w-full h-auto rounded-box bg-base-100"
                style={{ height: "auto" }}
                loading="lazy"
              />
            </figure>
          ))}
        </section>
      </main>
    </div>
  );
}
