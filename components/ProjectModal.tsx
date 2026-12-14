"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Figma,
  ImageOff,
  X,
} 

from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

type Props = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  const { lang, t } = useLanguage();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  const [index, setIndex] = useState(0);
  const count = project.images.length;

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Saat dibuka: kunci scroll halaman, fokus ke pop up, Esc untuk menutup,
  // dan jaga agar tombol Tab tidak keluar dari pop up.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeRef.current();
        return;
      }
      if (e.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;

      if (e.shiftKey && (current === first || current === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Panah kiri/kanan di keyboard menggeser galeri
  useEffect(() => {
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count, prev, next]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex animate-fade items-end justify-center bg-[#0a0f1a]/80 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="flex max-h-[92vh] w-full max-w-4xl animate-pop flex-col overflow-hidden rounded-t-2xl border border-line bg-paper shadow-2xl outline-none sm:rounded-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-8">
          <h3 id={titleId} className="text-xl font-semibold tracking-tight sm:text-2xl">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="-mr-2 rounded-md p-2 text-muted transition-colors hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        {/* Isi */}
        <div className="space-y-8 overflow-y-auto px-5 py-6 sm:px-8">
          {/* Galeri */}
          {count > 0 ? (
            <div>
              <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-surface">
                <Image
                  key={project.images[index]}
                  src={project.images[index]}
                  alt={`${project.title} – ${t.projects.imageOf(index + 1, count)}`}
                  fill
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="animate-fade object-contain"
                />

                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prev}
                      aria-label={t.projects.prev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-paper/80 p-2 backdrop-blur transition-colors hover:border-accent"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label={t.projects.next}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-paper/80 p-2 backdrop-blur transition-colors hover:border-accent"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <span className="absolute bottom-3 right-3 rounded-full bg-paper/80 px-3 py-1 font-mono text-xs backdrop-blur">
                      {index + 1} / {count}
                    </span>
                  </>
                )}
              </div>

              {count > 1 && (
                <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {project.images.map((src, i) => (
                    <li key={src} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={t.projects.imageOf(i + 1, count)}
                        aria-current={i === index ? "true" : undefined}
                        className={`relative block h-14 w-24 overflow-hidden rounded-md border transition ${
                          i === index
                            ? "border-accent"
                            : "border-line opacity-60 hover:opacity-100"
                        }`}
                      >
                        <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line text-muted">
              <ImageOff size={28} aria-hidden />
              <p className="text-sm">{t.projects.noImages}</p>
            </div>
          )}

          {/* Deskripsi lengkap */}
          <p className="whitespace-pre-line text-lg leading-relaxed text-muted">
            {project.description[lang]}
          </p>

          {/* Tools & Methods */}
          <div className="space-y-3">
            {/* Label */}
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Tools & Methods
            </h4>

            {/* Keywords */}
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition-all duration-300 hover:border-accent/90 hover:bg-accent/5 hover:text-accent"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan */}
          {(project.demo || project.github || project.figma) && (
            <div className="flex flex-wrap gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent"
                >
                  <ExternalLink size={15} /> {t.projects.demo}
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-ink"
                >
                  <Github size={15} /> {t.projects.source}
                </a>
              )}
              {project.figma && (
              <a
                href={project.figma}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <Figma size={15} />
                View on Figma
              </a>
            )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}