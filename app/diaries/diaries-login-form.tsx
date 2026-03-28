"use client";

import { useState } from "react";
import { DIARIES_TAB_TOKEN_KEY } from "@/lib/diaries-tab";

type Props = { onAuthed?: () => void };

export default function DiariesLoginForm({ onAuthed }: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const res = await fetch("/api/diaries-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError("Mật khẩu không đúng.");
        return;
      }
      const data: unknown = await res.json();
      const token =
        typeof data === "object" &&
        data !== null &&
        "token" in data &&
        typeof (data as { token: unknown }).token === "string"
          ? (data as { token: string }).token
          : null;
      if (!token) {
        setError("Phản hồi không hợp lệ.");
        return;
      }
      sessionStorage.setItem(DIARIES_TAB_TOKEN_KEY, token);
      onAuthed?.();
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center px-6 py-20">
      <div className="card bg-base-100 border border-primary/36 w-full max-w-sm shadow-lg">
        <div className="card-body">
          <h2 className="card-title text-primary font-bold justify-center">
            Phần nhật ký
          </h2>
          <p className="text-sm text-base-content/70 text-center">
            Mật khẩu ở đâu còn lâu mới nói =&#41;&#41;&#41;
          </p>
          <form onSubmit={onSubmit} className="flex flex-col gap-3 mt-2">
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              className="input input-bordered w-full"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={pending}
            />
            {error ? (
              <p className="text-sm text-error" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={pending || !password}
            >
              {pending ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                "Vào xem"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
