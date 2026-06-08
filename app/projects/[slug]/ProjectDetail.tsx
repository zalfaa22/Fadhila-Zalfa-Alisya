"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Project, projects } from "@/components/data";

const categoryColor: Record<string, string> = {
  Frontend: "bg-pink text-white border-pink/25",
  "UI/UX": "bg-purple-900 text-white border-purple-700/40",
  "Project Manager": "bg-yellow text-white border-yellow/25",
};

export default function ProjectDetail({ project }: { project: Project }) {
  // find prev & next for navigation
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <main className="min-h-screen bg-bg text-cream pb-20">
      {/* Hero banner */}
      <div className="w-full h-64 md:h-80 relative overflow-hidden">
        {/* Image */}
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-8xl md:text-9xl"
            style={{ background: project.gradient }}
          >
            {project.emoji}
          </div>
        )}
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
        {/* Back button */}
        <Link
          href="/projects"
          className="absolute top-6 left-6 inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-sm text-white text-xs font-extrabold px-4 py-2 rounded-full hover:bg-black/60 transition-colors uppercase tracking-wide"
        >
          ← Semua Projects
        </Link>
        {/* Category badge */}
        <span
          className={`absolute top-6 right-6 text-xs font-extrabold px-3 py-1 rounded-full border ${categoryColor[project.category]}`}
        >
          {project.category}
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6 pt-10">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-[11px] px-2.5 py-1 rounded-full bg-yellow/10 text-yellow border border-yellow/20 font-extrabold"
              >
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-dela text-3xl md:text-4xl text-cream mb-2 leading-tight">
            {project.title}
          </h1>
          <p className="text-pink-light text-sm font-semibold mb-8">
            {project.year}
          </p>
        </motion.div>

        {/* Info cards row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10"
        >
          {[
            { label: "Role", value: project.role },
            { label: "Durasi", value: project.duration },
            { label: "Tim", value: project.teamSize },
            { label: "Kategori", value: project.category },
          ].map((info) => (
            <div
              key={info.label}
              className="bg-card border border-border rounded-xl p-3.5 text-center"
            >
              <div className="text-[10px] text-cream/40 font-extrabold uppercase tracking-widest mb-1">
                {info.label}
              </div>
              <div className="text-cream text-xs font-extrabold leading-snug">
                {info.value}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mb-10"
        >
          <h2 className="font-dela text-lg text-yellow mb-3">
            📋 Deskripsi Project
          </h2>
          <p className="text-cream/75 leading-relaxed text-sm">
            {project.longDesc}
          </p>
        </motion.div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10"
        >
          <h2 className="font-dela text-lg text-yellow mb-3">⚡ Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="bg-card border-2 border-border text-cream/80 text-xs font-extrabold px-3 py-1.5 rounded-full hover:border-pink transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mb-10"
        >
          <h2 className="font-dela text-lg text-yellow mb-4">✦ Highlights</h2>
          <div className="flex flex-col gap-3">
            {project.highlights.map((h, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-card border border-border rounded-xl px-4 py-3"
              >
                <span className="text-pink font-extrabold text-sm flex-shrink-0 mt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-cream/75 text-sm leading-relaxed">
                  {h}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Links */}
        {(project.liveUrl || project.githubUrl || project.figmaUrl) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <h2 className="font-dela text-lg text-yellow mb-4">🔗 Links</h2>
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-pink text-white font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:bg-pink/80 transition-all hover:-translate-y-0.5"
                >
                  🌐 Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border-2 border-border text-cream font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:border-yellow hover:text-yellow transition-all"
                >
                  GitHub ↗
                </a>
              )}
              {project.figmaUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-card border-2 border-border text-cream font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:border-yellow hover:text-yellow transition-all"
                >
                  Figma ↗
                </a>
              )}
            </div>
          </motion.div>
        )}

        {/* Prev / Next navigation */}
        <div className="border-t border-border pt-8 grid grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group flex flex-col gap-1 bg-card border border-border rounded-xl p-4 hover:border-pink transition-colors"
            >
              <span className="text-[10px] text-cream/40 font-extrabold uppercase tracking-widest">
                ← Sebelumnya
              </span>
              <span className="text-sm font-extrabold text-cream group-hover:text-pink transition-colors leading-tight">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group flex flex-col gap-1 bg-card border border-border rounded-xl p-4 hover:border-pink transition-colors text-right"
            >
              <span className="text-[10px] text-cream/40 font-extrabold uppercase tracking-widest">
                Selanjutnya →
              </span>
              <span className="text-sm font-extrabold text-cream group-hover:text-pink transition-colors leading-tight">
                {next.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </div>

        {/* Back to all */}
        <div className="text-center mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border-2 border-border text-cream/60 font-extrabold text-xs px-6 py-3 rounded-full uppercase tracking-wide hover:border-pink hover:text-pink transition-all"
          >
            ← Lihat Semua Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
