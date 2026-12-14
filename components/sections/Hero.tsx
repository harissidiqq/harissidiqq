"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import Typewriter from "@/components/Typewriter";

export default function Hero() {
  const { lang, t } = useLanguage();

  return (
    <div className="animate-rise grid items-center gap-12 lg:grid-cols-2">
      <div>
        <p className="flex items-center gap-2 font-mono text-sm text-muted">
          <MapPin size={15} /> {profile.location}
        </p>
        <Typewriter
          text={`${t.hero.greeting} ${profile.name}.`}
          cursor="block"
          keepCursor
          className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:whitespace-nowrap lg:text-[clamp(2.25rem,4vw,4rem)]"
        />
        <p className="mt-6 text-lg leading-relaxed text-muted text-justify hyphens-auto">
          {profile.tagline[lang]}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            {t.hero.viewProjects} <ArrowRight size={16} />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
          >
            {t.hero.contactMe}
          </Link>
          <a
          href={profile.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          {t.hero.downloadCv}
          <ArrowUpRight size={16} />
        </a>
        </div>

        <div className="mt-10 flex items-center gap-5 text-muted">
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-ink">
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-line bg-surface lg:ml-auto lg:mr-0">
        <Image
          src={profile.photo}
          alt={profile.name}
          fill
          priority
          className="object-cover"
        />
      </div>
    </div>
  );
}