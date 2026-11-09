"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { getCourseCountdown } from "@/lib/course-countdown";

interface CourseCountdownProps {
  startsAt: string;
  lang: Locale;
}

export function CourseCountdown({ startsAt, lang }: CourseCountdownProps) {
  const [remaining, setRemaining] =
    useState<ReturnType<typeof getCourseCountdown>>(null);
  const isBn = lang === "bn";

  useEffect(() => {
    const update = () => setRemaining(getCourseCountdown(startsAt, Date.now()));
    update();
    const interval = window.setInterval(update, 1000);
    const onVisible = () => {
      if (document.visibilityState === "visible") update();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [startsAt]);

  if (!Number.isFinite(Date.parse(startsAt))) return null;

  const digits = new Intl.NumberFormat(isBn ? "bn-BD" : "en-US", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  });
  const startLabel = new Intl.DateTimeFormat(isBn ? "bn-BD" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  }).format(new Date(startsAt));
  const units = [
    { label: isBn ? "দিন" : "Days", value: remaining?.days },
    { label: isBn ? "ঘণ্টা" : "Hours", value: remaining?.hours },
    { label: isBn ? "মিনিট" : "Minutes", value: remaining?.minutes },
    { label: isBn ? "সেকেন্ড" : "Seconds", value: remaining?.seconds },
  ];

  return (
    <div className="rounded-[12px] border border-primary/15 bg-primary/5 p-3.5">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-secondary">
        <Timer className="size-3.5" aria-hidden />
        {remaining?.totalSeconds === 0
          ? isBn
            ? "কোর্স শুরু হয়েছে"
            : "This course has started"
          : isBn
            ? "কোর্স শুরু হতে বাকি"
            : "Course starts in"}
      </p>
      {remaining?.totalSeconds !== 0 && (
        <div
          role="timer"
          aria-live="off"
          aria-label={
            isBn ? "কোর্স শুরুর কাউন্টডাউন" : "Countdown to course start"
          }
          className="mt-3 grid grid-cols-4 gap-2"
        >
          {units.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-[8px] border border-primary/10 bg-white px-1 py-2.5 text-center"
            >
              <span className="block text-2xl font-bold leading-none tabular-nums tracking-tight text-[#203b17]">
                {value === undefined ? "--" : digits.format(value)}
              </span>
              <span className="mt-1.5 block text-[9px] font-medium text-slate-500">
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
      <p className="mt-2.5 text-[10px] leading-5 text-slate-500">
        <time dateTime={startsAt}>
          {startLabel}
          {isBn ? " (বাংলাদেশ সময়)" : " (Bangladesh time)"}
        </time>
      </p>
    </div>
  );
}
