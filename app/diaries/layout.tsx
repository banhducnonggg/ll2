import DiariesTabGate from "./diaries-tab-gate";

export default function DiariesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DiariesTabGate>{children}</DiariesTabGate>;
}
