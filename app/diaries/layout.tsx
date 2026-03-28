import { cookies } from "next/headers";
import {
  DIARIES_SESSION_COOKIE,
  isValidDiariesSession,
} from "@/lib/diaries-auth";
import DiariesLoginForm from "./diaries-login-form";

export default async function DiariesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get(DIARIES_SESSION_COOKIE)?.value;
  if (!isValidDiariesSession(session)) {
    return <DiariesLoginForm />;
  }
  return <>{children}</>;
}
