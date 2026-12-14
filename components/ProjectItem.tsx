"use client";

import Image from "next/image";
import { ArrowUpRight, ImageOff } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

type Props = {
  project: Project;
  onOpen: (project: Project) => void;
};

const MAX_CHIPS = 4;

export default function ProjectItem({ project, onOpen }: Props) {
  const { lang, t } = useLanguage();
  const cover = project.images[0];
  const extra = project.stack.length - MAX_CHIPS;

  return (
    <article className="group relative flex h-full animate-rise flex-col overflow-hidden rounded-xl border border-line bg-surface/40 transition-colors hover:border-accent/60">
      {/* Sampul */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-surface">
        {cover ? (
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 640px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-line">
            <ImageOff size={28} aria-hidden />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">
          {/* after:inset-0 membuat seluruh kartu bisa diklik */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 line-clamp-3 leading-relaxed text-muted">
          {project.summary[lang]}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.stackLabel}>
          {project.stack.slice(0, MAX_CHIPS).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
            >
              {tech}
            </li>
          ))}
          {extra > 0 && (
            <li className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              +{extra}
            </li>
          )}
        </ul>

        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-accent"
        >
          {t.projects.details}
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}