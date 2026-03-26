"use client";

import { useEffect, useState } from "react";

export function TimeElapsed() {
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeElapsed = () => {
      // December 19, 2024 at 6:00 PM GMT+7 = 11:00 AM UTC (GMT+7 is UTC+7)
      const startDate = new Date("2024-12-19T11:00:00Z");
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      if (difference < 0) {
        setTimeElapsed({
          years: 0,
          months: 0,
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      const seconds = Math.floor(difference / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);

      const startYear = startDate.getFullYear();
      const startMonth = startDate.getMonth();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth();
      const currentDay = now.getDate();

      let years = currentYear - startYear;
      let months = currentMonth - startMonth;

      if (currentDay < 19) {
        months--;
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      let daysSinceLast19th: number;
      if (currentDay >= 19) {
        daysSinceLast19th = currentDay - 19;
      } else {
        const daysInLastMonth = new Date(
          currentYear,
          currentMonth,
          0,
        ).getDate();
        daysSinceLast19th = daysInLastMonth - 19 + currentDay;
      }

      setTimeElapsed({
        years,
        months,
        days: daysSinceLast19th,
        hours: hours % 24,
        minutes: minutes % 60,
        seconds: seconds % 60,
      });
    };

    calculateTimeElapsed();
    const interval = setInterval(calculateTimeElapsed, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUnit = (value: number, unit: string) => {
    if (value === 0) return null;
    return `${value} ${unit}`;
  };

  const timeParts = [
    formatUnit(timeElapsed.years, "năm"),
    formatUnit(timeElapsed.months, "tháng"),
    formatUnit(timeElapsed.days, "ngày"),
    formatUnit(timeElapsed.hours, "giờ"),
    formatUnit(timeElapsed.minutes, "phút"),
    formatUnit(timeElapsed.seconds, "giây"),
  ].filter(Boolean);

  const displayText =
    timeParts.length > 0 ? (
      <>Mấy nhỏ phát cơm chó được</>
    ) : (
      "Ngày không tồn tại"
    );
  return (
    <div className="card card-border shadow-sm bg-base-100 backdrop-blur-sm w-fit max-w-[96vw] md:max-w-[69vw] border-primary/36">
      <div className="card-body gap-4 p-4">
        <h2 className="card-title justify-center font-serif font-bold">
          {displayText}
        </h2>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 ">
          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.years}
            </div>
            <div className="text-sm font-bold text-primary">Năm</div>
          </div>

          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.months}
            </div>
            <div className="text-sm font-bold text-primary">Tháng</div>
          </div>

          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.days}
            </div>
            <div className="text-sm font-bold text-primary">Ngày</div>
          </div>

          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.hours}
            </div>
            <div className="text-sm font-bold text-primary">Giờ</div>
          </div>

          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.minutes}
            </div>
            <div className="text-sm font-bold text-primary">Phút</div>
          </div>

          <div className="rounded-xl border border-primary/36 bg-primary/10 p-2 text-center">
            <div className="font-thin text-5xl text-primary">
              {timeElapsed.seconds}
            </div>
            <div className="text-sm font-bold text-primary">Giây</div>
          </div>
        </div>
      </div>
    </div>
  );
}
