"use client";

import { useEffect, useState } from "react";

export interface IndiaClock {
  time: string;
  tz: string;
}

const INDIA_TZ = "Asia/Kolkata";

function formatIndiaClock(): IndiaClock {
  const now = new Date();
  const timeFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: INDIA_TZ,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const tzFmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: INDIA_TZ,
    timeZoneName: "shortOffset",
  });

  const parts = tzFmt.formatToParts(now);
  const rawOffset =
    parts.find((p) => p.type === "timeZoneName")?.value || "GMT+5:30";
  const tz = rawOffset.replace("GMT", "UTC");

  return {
    time: timeFmt.format(now),
    tz,
  };
}

export function useIndiaClock(): IndiaClock {
  const [clock, setClock] = useState<IndiaClock>({
    time: "--:--",
    tz: "UTC+5:30",
  });

  useEffect(() => {
    const update = () => setClock(formatIndiaClock());
    const initId = window.setTimeout(update, 0);
    const intervalId = window.setInterval(update, 15000);
    return () => {
      window.clearTimeout(initId);
      window.clearInterval(intervalId);
    };
  }, []);

  return clock;
}
