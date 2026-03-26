import CenterPopup from "./components/landing/one";

export default function Home() {
  return (
    <div className="min-h-screen bg-base">
      <CenterPopup />
      <main className="relative mx-auto flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-primary font-serif">
          Long<span className="text-secondary"> Linh</span>
        </h1>
        <p className="text-sm text-base-content">
          (Được rồi anh không nghĩ ra cái tên nào)
        </p>
      </main>
    </div>
  );
}
