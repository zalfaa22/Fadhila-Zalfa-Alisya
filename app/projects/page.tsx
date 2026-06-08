"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { projects } from "@/components/data";

const categories = ["Semua", "Frontend", "UI/UX", "Project Manager"];

const categoryColor: Record<string, string> = {
  Frontend: "bg-pink text-white border-pink/25",
  "UI/UX": "bg-purple-900 text-white border-purple-700/40",
  "Project Manager": "bg-yellow text-white border-yellow/25",
};

export default function ProjectsPage() {
  const [active, setActive] = useState("Semua");

  const filtered =
    active === "Semua"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <main className="min-h-screen bg-bg text-cream pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-pink-light text-sm font-extrabold hover:text-yellow transition-colors mb-10"
        >
          ← Kembali ke Home
        </Link>

        {/* Header */}
        <div className="mb-10">
          <span className="inline-block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest mb-3">
            Portfolio
          </span>
          <h1 className="font-dela text-5xl md:text-6xl mb-2">
            All <span className="text-pink">Projects</span>
          </h1>
          <p className="text-cream/50 text-sm">
            {projects.length} project — klik untuk melihat detail
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const count =
              cat === "Semua"
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wide border-2 transition-all ${
                  active === cat
                    ? "bg-pink border-pink text-white"
                    : "border-border text-cream/50 hover:border-pink-light hover:text-pink-light"
                }`}
              >
                {cat}{" "}
                {count > 0 && <span className="opacity-60">({count})</span>}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block h-full"
                >
                  <div className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-pink transition-all duration-200 group-hover:-translate-y-1.5 h-full flex flex-col">
                    {/* Thumb */}
                    <div className="h-36 relative overflow-hidden">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-5xl"
                          style={{ background: p.gradient }}
                        >
                          {p.emoji}
                        </div>
                      )}
                      <span className="absolute top-2.5 right-2.5 bg-pink text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                        {p.year}
                      </span>
                      <span
                        className={`absolute top-2.5 left-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${categoryColor[p.category]}`}
                      >
                        {p.category}
                      </span>
                    </div>
                    {/* Body */}
                    <div className="p-4 flex flex-col flex-1">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-yellow/10 text-yellow border border-yellow/20 font-extrabold"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="font-dela text-sm text-cream mb-1.5 group-hover:text-pink transition-colors leading-tight">
                        {p.title}
                      </h3>
                      <p className="text-cream/50 text-xs leading-relaxed flex-1 line-clamp-2">
                        {p.shortDesc}
                      </p>
                      <div className="mt-3 text-pink text-xs font-extrabold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Lihat Detail →
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-cream/30 font-dela text-2xl">
            Belum ada project di kategori ini ✦
          </div>
        )}
      </div>
    </main>
  );
}
