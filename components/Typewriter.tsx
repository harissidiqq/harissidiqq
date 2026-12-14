"use client";

import { useEffect, useState, type ReactNode } from "react";

type Props = {
  text: string;
  className?: string;
  speed?: number; // milidetik per huruf
  startDelay?: number; // jeda sebelum mulai mengetik
  cursor?: "block" | "underscore";
  keepCursor?: boolean; // true = kursor tetap berkedip selamanya
  prefix?: ReactNode; // tampil sebelum teks, tidak ikut diketik
};

export default function Typewriter({
  text,
  className = "",
  speed = 80,
  startDelay = 300,
  cursor = "block",
  keepCursor = false,
  prefix,
}: Props) {
  const [count, setCount] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Pengguna yang mematikan animasi langsung melihat teks penuh
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      setShowCursor(keepCursor);
      return;
    }

    let i = 0;
    let interval: ReturnType<typeof setInterval> | undefined;
    let hide: ReturnType<typeof setTimeout> | undefined;

    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);

        if (i >= text.length) {
          if (interval) clearInterval(interval);
          // Setelah selesai, kursor berkedip sebentar lalu hilang
          if (!keepCursor) hide = setTimeout(() => setShowCursor(false), 1800);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
      if (hide) clearTimeout(hide);
    };
  }, [text, speed, startDelay, keepCursor]);

  const typing = count < text.length;
  const cursorClass = typing ? "" : "animate-pulse";

  return (
    <h1 className={className} aria-label={text}>
      {prefix}
      <span aria-hidden>
        {text.slice(0, count)}
        {showCursor &&
          (cursor === "block" ? (
            <span
              className={`ml-2 inline-block h-[0.85em] w-[0.5em] translate-y-[0.08em] bg-accent ${cursorClass}`}
            />
          ) : (
            <span className={`text-accent ${cursorClass}`}>_</span>
          ))}
        {/* Sisa teks disembunyikan agar tinggi judul tidak melompat saat mengetik */}
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </h1>
  );
}