"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const isEn = lang === "en";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEn}
      aria-label="Language / Bahasa"
      onClick={() => setLang(isEn ? "id" : "en")}
      className="relative grid h-9 w-[84px] grid-cols-2 items-center rounded-full border border-line bg-surface p-1 font-mono text-xs"
    >
      {/* Penggeser */}
      <span
        aria-hidden
        className={`absolute left-1 top-1 h-[26px] w-[37px] rounded-full bg-ink transition-transform duration-300 ease-out ${
          isEn ? "translate-x-[37px]" : "translate-x-0"
        }`}
      />
      <span
        className={`relative z-10 text-center font-medium transition-colors duration-300 ${
          isEn ? "text-muted" : "text-paper"
        }`}
      >
        ID
      </span>
      <span
        className={`relative z-10 text-center font-medium transition-colors duration-300 ${
          isEn ? "text-paper" : "text-muted"
        }`}
      >
        EN
      </span>
    </button>
  );
}