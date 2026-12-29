"use client";

import { useEffect, useState } from "react";

interface LiveClockProps {
  cityLabel: string;
  timeZone?: string;
}

interface ClockSnapshot {
  time: string;
  tz: string;
}

function getClockSnapshot(timeZone: string): ClockSnapshot {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((part) => [part.type, part.value])
  );

  const utcAsLocal = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute)
  );
  const offsetMinutes = Math.round(
    (utcAsLocal - Math.floor(now.getTime() / 60000) * 60000) / 60000
  );
  const absMinutes = Math.abs(offsetMinutes);
  const remMinutes = absMinutes % 60;
  const suffix = remMinutes ? `:${String(remMinutes).padStart(2, "0")}` : "";

  return {
    time: `${parts.hour}:${parts.minute}`,
    tz: `UTC${offsetMinutes >= 0 ? "+" : "−"}${Math.floor(absMinutes / 60)}${suffix}`,
  };
}

export function LiveClock({
  cityLabel,
  timeZone = "Europe/Warsaw",
}: LiveClockProps) {
  const [snapshot, setSnapshot] = useState<ClockSnapshot | null>(null);

  useEffect(() => {
    const update = () => setSnapshot(getClockSnapshot(timeZone));
    update();

    const now = Date.now();
    const delayToNextMinute = 60000 - (now % 60000) + 50;
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      update();
      intervalId = window.setInterval(update, 60000);
    }, delayToNextMinute);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [timeZone]);

  return (
    <>
      <time className="f-clock" dateTime={snapshot?.time}>
        {snapshot?.time ?? "--:--"}
      </time>{" "}
      <span className="f-clock__tz">{snapshot?.tz}</span> {cityLabel}
    </>
  );
}
