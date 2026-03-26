"use client";

import { useEffect, useState } from "react";

type CenterPopupProps = {
  storageKey?: string;
};

export default function CenterPopup({
  storageKey = "ll:center-popup-seen",
}: CenterPopupProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const seen = sessionStorage.getItem(storageKey);
        if (!seen) setOpen(true);
      } catch {
        setOpen(true);
      }
    }, 0);

    return () => window.clearTimeout(id);
  }, [storageKey]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(storageKey, "1");
    } catch {
      // ignore write failures (privacy mode, etc)
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/69 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="card w-full max-w-md bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="card-title font-serif font-bold">
            Đôi lời của dev
          </h2>
          <p className="text-sm text-base-content/80">
            Chúc mừng sinh nhật Long 🥳
            <br />
            Bao giờ cần bỏ cái popup này thì bảo dev nhé =&#41;&#41;&#41;
          </p>

          <div className="card-actions justify-center mt-4">
            <button className="btn btn-primary btn-soft" onClick={close} type="button">
              OK vào phần chính nhé
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
