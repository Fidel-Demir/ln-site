"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Globe,
  Monitor,
  Search,
  Smartphone,
  X,
  CheckCircle2,
  FolderGit2,
} from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/projects";

type FilterType = "all" | ProjectCategory;

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "web", label: "Web Siteleri" },
  { key: "mobile", label: "Mobil (APK)" },
  { key: "desktop", label: "Masaüstü (EXE)" },
];

function CategoryIcon({ category }: { category: ProjectCategory }) {
  if (category === "web") return <Globe className="h-4 w-4 text-stone-700" />;
  if (category === "mobile")
    return <Smartphone className="h-4 w-4 text-stone-700" />;
  return <Monitor className="h-4 w-4 text-stone-700" />;
}

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((item) => {
      const matchesCategory =
        activeFilter === "all" || item.category === activeFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeFilter, query]);

  const counts = useMemo(
    () => ({
      total: PROJECTS.length,
      web: PROJECTS.filter((p) => p.category === "web").length,
      mobile: PROJECTS.filter((p) => p.category === "mobile").length,
      desktop: PROJECTS.filter((p) => p.category === "desktop").length,
    }),
    []
  );

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-zinc-900">
      {/* Üst Çizgi & Navigasyon */}
      <header className="sticky top-0 z-30 border-b border-stone-300/70 bg-[#F4F1EA]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white font-serif text-lg font-semibold tracking-tight text-zinc-900 shadow-xs">
              LN
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-zinc-900">
                LN Studio
              </p>
              <p className="text-xs text-stone-500">
                Projeler & İndirme Merkezi
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-6 text-xs font-medium text-stone-600 sm:flex">
            <span>{counts.web} Web</span>
            <span className="h-3 w-px bg-stone-300" />
            <span>{counts.mobile} APK</span>
            <span className="h-3 w-px bg-stone-300" />
            <span>{counts.desktop} Masaüstü</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Editoryal Hero */}
        <section className="mb-10 border-b border-stone-300/70 pb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
            Yayınlanan Çalışmalar Arşivi
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-medium tracking-tight text-zinc-900 sm:text-5xl">
            Geliştirilen web platformları, mobil uygulamalar ve masaüstü
            araçları.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600">
            Web projelerini doğrudan tarayıcıda açabilir, Android APK ve Windows
            masaüstü uygulamalarını tek tıkla indirebilirsiniz.
          </p>
        </section>

        {/* Filtreler ve Arama */}
        <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Proje kategorileri"
          >
            {FILTERS.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-zinc-900 text-stone-50 shadow-xs"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Proje veya teknoloji ara..."
              className="min-h-[40px] w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-3 text-sm text-zinc-900 placeholder:text-stone-400 focus:border-zinc-900 focus:outline-none"
            />
          </div>
        </section>

        {/* Bento Grid Proje Kartları */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-stone-200 bg-white p-12 text-center">
            <p className="font-serif text-xl text-zinc-900">
              Eşleşen proje bulunamadı.
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Arama terimini temizleyip tüm projeleri görüntüleyebilirsiniz.
            </p>
          </div>
        ) : activeFilter === "all" ? (
          <div className="space-y-8">
            {(
              [
                { key: "web", title: "Web Siteleri & Platformlar" },
                { key: "mobile", title: "Mobil Uygulamalar (APK)" },
                { key: "desktop", title: "Masaüstü Uygulamaları (EXE)" },
              ] as const
            ).map((group) => {
              const items = filteredProjects.filter(
                (p) => p.category === group.key
              );
              if (items.length === 0) return null;
              return (
                <section
                  key={group.key}
                  className="rounded-2xl border border-stone-300/70 bg-[#FAF9F6]/60 p-4 sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between border-b border-stone-200/80 pb-3">
                    <div className="flex items-center gap-2">
                      <CategoryIcon category={group.key} />
                      <h2 className="font-serif text-lg font-medium text-zinc-900">
                        {group.title}
                      </h2>
                    </div>
                    <span className="rounded-md bg-stone-200/70 px-2 py-0.5 font-mono text-xs text-stone-700">
                      {items.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((project) => (
                      <article
                        key={project.id}
                        className="group flex flex-col justify-between rounded-xl border border-stone-200/90 bg-[#FAF9F6] p-5 transition-all hover:border-stone-300 hover:shadow-xs"
                      >
                        <div>
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#F4F1EA] px-2.5 py-1 text-xs font-medium text-stone-700">
                              <CategoryIcon category={project.category} />
                              {project.categoryLabel}
                            </span>
                            <span className="font-mono text-[11px] text-stone-500">
                              {project.version}
                            </span>
                          </div>

                          <h3 className="font-serif text-xl font-medium tracking-tight text-zinc-900">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-stone-600">
                            {project.subtitle}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-stone-600 line-clamp-3">
                            {project.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-stone-200/60 px-2 py-0.5 text-[11px] font-medium text-stone-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-200/70 pt-4">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-stone-50 transition-colors hover:bg-zinc-800"
                            >
                              Siteye Git
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          )}

                          {project.downloadUrl && (
                            <a
                              href={project.downloadUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-50 transition-colors hover:bg-stone-700"
                            >
                              <Download className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">
                                {project.downloadLabel ?? "İndir"}
                              </span>
                            </a>
                          )}

                          <button
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100"
                          >
                            Detaylar
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-6 transition-all hover:border-stone-300 hover:shadow-sm ${
                  project.featured ? "lg:col-span-2 md:col-span-2" : ""
                }`}
              >
                <div>
                  {/* Üst Meta */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-stone-200 bg-[#F7F5F0] px-2.5 py-1 text-xs font-medium text-stone-700">
                      <CategoryIcon category={project.category} />
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono text-xs text-stone-500">
                      {project.version} · {project.platform}
                    </span>
                  </div>

                  {/* Başlık & Açıklama */}
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-zinc-900">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-amber-800">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {project.description}
                  </p>

                  {/* Teknoloji Etiketleri */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Alt Aksiyonlar */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-stone-100 pt-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                    >
                      Siteye Git
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.downloadUrl && (
                    <a
                      href={project.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-amber-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {project.downloadLabel ?? "İndir"}
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto inline-flex min-h-[40px] items-center rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-50"
                  >
                    Detaylar
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>

      {/* Alt Bilgi */}
      <footer className="border-t border-stone-200/90 bg-white/60 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © 2026 LN Studio. Tüm projeler tek merkezden sunulmaktadır.
          </p>
          <p>Yeni proje veya sürüm eklemek için: src/data/projects.ts</p>
        </div>
      </footer>

      {/* Detay Modalı */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800">
                  <CategoryIcon category={selectedProject.category} />
                  {selectedProject.categoryLabel} · {selectedProject.version}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-medium text-zinc-900">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-stone-500">
                  {selectedProject.subtitle}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Kapat"
                className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-zinc-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              {selectedProject.description}
            </p>

            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
                Öne Çıkan Özellikler
              </p>
              <ul className="space-y-2">
                {selectedProject.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-stone-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-stone-100 pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800"
                >
                  Siteye Git
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {selectedProject.downloadUrl && (
                <a
                  href={selectedProject.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800"
                >
                  <Download className="h-4 w-4" />
                  {selectedProject.downloadLabel ?? "İndir"}
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-stone-200 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  <FolderGit2 className="h-4 w-4" />
                  Kaynak Kod
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
