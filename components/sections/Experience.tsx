"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Briefcase } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-12 lg:grid-cols-3 text-justify whitespace-pre-line hyphens-none">
      <PageHeader
        title={t.experience.title}
        description={t.experience.description}
      />

      <ol className="relative ml-2 border-l border-line lg:col-span-2 text-justify hyphens-none">
        {experiences.map((exp) => (
          <li
            key={`${exp.company}-${exp.period.en}`}
            className="relative pb-14 pl-8 last:pb-0"
          >
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper " />
            <p className="font-mono text-sm text-muted">
              {exp.period[lang]} &middot; {exp.location}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight">{exp.role[lang]}</h3>
            <p className="mt-1 flex items-center gap-2 text-muted">
              <Briefcase size={15} /> {exp.company}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-justify hyphens-none marker:text-accent">
              {exp.points[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}