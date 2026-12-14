
"use client";

import { useLanguage } from "@/components/LanguageProvider";
import PageHeader from "@/components/PageHeader";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-12 lg:grid-cols-3">
      <PageHeader
        title={t.skills.title}
        description={t.skills.description}
      />

      <div className="divide-y divide-line lg:col-span-2">
        {skillGroups.map((group) => (
          <section
            key={group.title.en}
            className="grid gap-4 py-8 sm:grid-cols-[10rem_1fr]"
          >
            <h3 className="font-semibold">
              {group.title[lang]}
            </h3>

            <ul className="flex flex-wrap gap-2">
              {group.items[lang].map((item) => (
                <li
                  key={item}
                  className="
                    cursor-default rounded-full
                    border border-line
                    bg-surface px-3.5 py-1.5
                    font-mono text-sm
                    transition-all duration-300 ease-out
                    hover:-translate-y-1
                    hover:scale-105
                    hover:border-accent
                    hover:bg-accent/10
                    hover:text-accent
                    hover:shadow-[0_0_15px_rgba(163,230,53,0.15)]
                  "
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
