"use client";

import { GraduationCap } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { education } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

export default function Education() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-12 lg:grid-cols-3">
      <PageHeader
        title={t.education.title}
        description={t.education.description}
      />

      <ul className="divide-y divide-line lg:col-span-2">
        {education.map((item) => (
          <li
            key={`${item.school}-${[item.period[lang]]}`}
            className="grid gap-2 py-8 sm:grid-cols-[10rem_1fr]"
          >
            <p className="font-mono text-sm text-muted">{item.period[lang]}</p>
            <div>
              <h3 className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                <GraduationCap size={18} className="text-accent" /> {item.school}
              </h3>
              <p className="mt-1">{item.degree[lang]}</p>
              {item.note && (
                <p className="mt-2 leading-relaxed text-muted text-justify hyphens-auto">
                  {item.note[lang]}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}