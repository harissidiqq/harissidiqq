
"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import PageHeader from "@/components/PageHeader";
import ProjectItem from "@/components/ProjectItem";
import ProjectModal from "@/components/ProjectModal";
import {
  projects,
  projectCategories,
  allProjectsLabel,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

const INITIAL_COUNT = 2;

type Filter = "all" | ProjectCategory;

export default function Projects() {
  const { t, lang } = useLanguage(); // sesuaikan "lang" dengan nama field bahasa di LanguageProvider Anda
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  // Hanya tampilkan tab untuk kategori yang punya proyek
  const tabs = useMemo(
    () => [
      { key: "all" as Filter, label: allProjectsLabel[lang], count: projects.length },
      ...projectCategories
        .map((c) => ({
          key: c.key as Filter,
          label: c.label[lang],
          count: projects.filter((p) => p.categories.includes(c.key)).length,
        }))
        .filter((c) => c.count > 0),
    ],
    [lang]
  );

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(filter));

  const hasMore = filtered.length > INITIAL_COUNT;
  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);

  const changeFilter = (key: Filter) => {
    setFilter(key);
    setExpanded(false); // kembali ke tampilan ringkas saat ganti tab
  };

  const toggle = () => {
    // Saat menutup, gulir kembali ke awal bagian agar tidak tersesat
    if (expanded) {
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setExpanded((v) => !v);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-3">
      <PageHeader title={t.projects.title} description={t.projects.description} />

      <div className="lg:col-span-2">
        {/* Tab filter: bisa digeser horizontal di layar kecil */}
        <div
          role="tablist"
          className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-2"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => changeFilter(tab.key)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-sm font-medium
                  transition-all duration-150 ease-out
                  active:scale-95
                  active:translate-y-0.5
                  ${
                  active
                    ? "border-accent/60 bg-accent/10 text-accent"
                    : "border-line hover:border-accent/60 hover:bg-accent/5 hover:text-accent"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {visible.map((project) => (
            <ProjectItem key={project.title} project={project} onOpen={setSelected} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink"
            >
              {expanded ? (
                <>
                  {t.projects.showLess} <ChevronUp size={16} />
                </>
              ) : (
                <>
                  {t.projects.showMore} (+{filtered.length - INITIAL_COUNT}){" "}
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}