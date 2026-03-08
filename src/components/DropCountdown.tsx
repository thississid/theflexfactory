"use client";

import { useEffect, useState } from "react";
import { DROP_001_LAUNCH_DATE } from "@/lib/constants";

function getTimeLeft(target: Date) {
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds, isPast: false };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function DropCountdown() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(DROP_001_LAUNCH_DATE));

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => {
      setTimeLeft(getTimeLeft(DROP_001_LAUNCH_DATE));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  if (!mounted) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
        {["DAYS", "HOURS", "MINUTES", "SECONDS"].map((label) => (
          <div key={label} className="rounded-lg border border-border bg-card/80 px-4 py-5 backdrop-blur sm:px-6 sm:py-6">
            <div className="text-2xl font-bold tabular-nums text-primary sm:text-3xl md:text-4xl">--</div>
            <div className="mt-1 text-xs font-medium uppercase tracking-widest text-muted">{label}</div>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.isPast) {
    return (
      <p className="text-xl font-semibold text-primary sm:text-2xl">
        Drop is live. Follow us for the link.
      </p>
    );
  }

  const units = [
    { value: timeLeft.days, label: "DAYS" },
    { value: timeLeft.hours, label: "HOURS" },
    { value: timeLeft.minutes, label: "MINUTES" },
    { value: timeLeft.seconds, label: "SECONDS" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
      {units.map(({ value, label }) => (
        <div key={label} className="rounded-lg border border-border bg-card/80 px-4 py-5 backdrop-blur sm:px-6 sm:py-6">
          <div className="text-2xl font-bold tabular-nums text-primary sm:text-3xl md:text-4xl">
            {label === "DAYS" ? value : pad(value)}
          </div>
          <div className="mt-1 text-xs font-medium uppercase tracking-widest text-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}
