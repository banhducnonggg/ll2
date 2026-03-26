import CenterPopup from "./components/landing/one";
import { TimeElapsed } from "./components/landing/counter";
import Link from "next/link";
import { SiInstagram } from "@icons-pack/react-simple-icons";

export default function Home() {
  return (
    <div className="min-h-screen bg-base-200">
      <CenterPopup />
      <main className="relative mx-auto min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl md:mb-1 font-bold text-primary font-serif">
          Long<span className="text-secondary"> Linh</span>
        </h1>
        <p className="text-sm text-base-content mb-8">
          (Được rồi anh không nghĩ ra cái tên nào)
        </p>
        <TimeElapsed />
        <div className="flex flex-col md:flex-row gap-4 mt-8">
          <Link
            href="https://www.instagram.com/cheapbong/"
            role="button"
            className="btn btn-primary"
            rel="noopener noreferrer"
            target="_blank"
          >
            <SiInstagram size={20} />
            cheapbong
          </Link>
          <Link
            href="https://www.instagram.com/ppl.cosmo/"
            role="button"
            className="btn btn-base-300"
            rel="noopener noreferrer"
            target="_blank"
          >
            <SiInstagram size={20} />
            ppl.cosmo
          </Link>
        </div>
      </main>
    </div>
  );
}
