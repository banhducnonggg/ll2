import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer footer-center bg-gradient-to-b from-base to-base-300 text-base-content p-4 mt-4 flex flex-col items-center justify-center">
      <div>
        <p className="font-semibold text-md font-mono">
          Tạo bởi:{" "}
          <Link
            href="https://anormalhuman.vercel.app"
            className="link link-hover text-error"
            target="_blank"
            rel="noopener noreferrer"
          >
            @1 người bình thường
          </Link>
        </p>
      </div>
    </footer>
  );
}
