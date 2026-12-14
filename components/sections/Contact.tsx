"use client";

import { Mail } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { profile } from "@/data/portfolio";
import { useState } from "react";

export default function Contact() {
  const { t } = useLanguage();
  const [showEmailOptions, setShowEmailOptions] = useState(false);

  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] bg-gradient-to-r from-accent to-ink text-paper md:rounded-[2.75rem]">
      {/* Pola grid tipis, memudar ke kanan */}
      {/* <div */}
        {/* aria-hidden */}
        {/* className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,#131B2B_1px,transparent_1px),linear-gradient(to_bottom,#131B2B_1px,transparent_1px)] [background-size:40px_40px] [mask-image:linear-gradient(to_right,black,transparent_85%)]" */}
      {/* /> */}

      <div className="relative flex flex-col gap-8 px-7 pb-9 pt-14 sm:px-12 sm:py-12 md:flex-row md:items-center md:justify-between md:gap-10 md:px-14 md:py-14">
        <div>
          <p className="text-lg">{t.contact.eyebrow}</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-5xl">
            {t.contact.heading}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed">{t.contact.body}</p>
        </div>

        <a
        href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-full bg-paper px-8 py-4 text-lg font-medium text-ink transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-paper active:scale-95 md:w-auto"
      >
        {t.contact.cta}
        <Mail size={20} className="transition-transform group-hover:-rotate-6" />
      </a>
      </div>
    </div>
  );
}