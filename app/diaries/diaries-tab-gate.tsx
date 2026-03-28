"use client";

import { useEffect, useState } from "react";
import { DIARIES_TAB_TOKEN_KEY } from "@/lib/diaries-tab";
import DiariesLoginForm from "./diaries-login-form";

type Phase = "boot" | "anon" | "in";

export default function DiariesTabGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<Phase>("boot");

  useEffect(() => {
    const token = sessionStorage.getItem(DIARIES_TAB_TOKEN_KEY);
    if (!token) {
      queueMicrotask(() => setPhase("anon"));
      return;
    }

    let cancelled = false;
    (async () => {
      const res = await fetch("/api/diaries-auth", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (cancelled) return;
      if (res.ok) {
        setPhase("in");
      } else {
        sessionStorage.removeItem(DIARIES_TAB_TOKEN_KEY);
        setPhase("anon");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (phase === "boot") {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (phase === "anon") {
    return (
      <DiariesLoginForm
        onAuthed={() => setPhase("in")}
      />
    );
  }

  return <>{children}</>;
}
