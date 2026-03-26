export default function Diaries() {
  return (
    <div className="min-h-screen bg-base-200">
      <main className="relative mx-auto min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
        <p className="badge badge-outline badge-neutral mb-4 uppercase tracking-widest font-serif">
          Không coi được thì nên xem lại
        </p>
        <h1 className="text-4xl md:text-5xl mb-16 font-bold text-primary">
          Nhật ký
        </h1>

        {/* List of diaries */}
        <div className="flex flex-col gap-4 w-sm md:w-xl">
          {/* Diary item */}
          <details
            className="collapse bg-base-100 border border-primary/36 join-item select-none text-left transition-all duration-300"
            name="my-accordion-det"
          >
            <summary className="collapse-title font-semibold text-base-content">
              {/* This is emoji */}
              <span>Emoji</span>
              {/* This is title */}
              <span className="ml-2">Đây là tiêu đề</span>
            </summary>
            {/* This is content  */}
            <div className="collapse-content text-sm text-base-content/90">
              Đây là nội dung
            </div>
          </details>
          {/* Diary item */}
          <details
            className="collapse bg-base-100 border border-primary/36 join-item select-none text-left transition-all duration-300"
            name="my-accordion-det"
          >
            <summary className="collapse-title font-semibold text-base-content">
              {/* This is emoji */}
              <span>Emoji</span>
              {/* This is title */}
              <span className="ml-2">Đây là tiêu đề</span>
            </summary>
            {/* This is content  */}
            <div className="collapse-content text-sm text-base-content/90">
              Đây là nội dung
            </div>
          </details>
        </div>
      </main>
    </div>
  );
}
