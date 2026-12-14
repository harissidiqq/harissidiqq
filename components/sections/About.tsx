"use client";

import { Mail, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { profile } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

export default function About() {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-12 lg:grid-cols-3 text-justify whitespace-pre-line hyphens-none">
      <PageHeader
        title={t.about.title}
        description={t.about.description}
      />

      <div className="lg:col-span-2">
        <div className="space-y-6 text-lg leading-relaxed text-justify hyphens-none">
          {profile.about[lang].map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <dl className="mt-14 divide-y divide-line">
          <div className="flex items-center gap-4 py-4">
            <dt className="flex w-32 items-center gap-2 text-sm text-muted">
              <MapPin size={15} /> {t.about.location}
            </dt>
            <dd className="text-sm">{profile.location}</dd>
          </div>
          <div className="flex items-center gap-4 py-4">
            <dt className="flex w-32 items-center gap-2 text-sm text-muted">
              <Mail size={15} /> {t.about.email}
            </dt>
            <dd className="text-sm">
              <a href={`mailto:${profile.email}`} className="hover:text-accent">
                {profile.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}