"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "./data";

const categoryColor: Record<string, string> = {
  Frontend: "bg-pink text-white border-pink/25",
  "UI/UX": "bg-purple-900 text-white border-purple-700/40",
  "Project Manager": "bg-yellow text-white border-yellow/25",
};

export default function Projects() {
  const featured = projects.slice(0, 6);

  return (
    <section id="projects" className="py-20 px-6 bg-bg">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest mb-3">
              Projects
            </span>
            <h2 className="font-dela text-4xl md:text-5xl">
              Featured <span className="text-pink">Work</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="self-start sm:self-end border-2 border-border text-cream/70 font-extrabold text-xs px-5 py-2.5 rounded-full uppercase tracking-wide hover:border-yellow hover:text-yellow transition-all whitespace-nowrap"
          >
            All Projects ({projects.length}) →
          </Link>
        </div>
        <div className="w-12 h-1 bg-yellow rounded-full mb-8" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <Link href={`/projects/${p.slug}`} className="group block">
                <div className="bg-card border-2 border-border rounded-2xl overflow-hidden hover:border-pink transition-all duration-200 group-hover:-translate-y-1.5">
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
                  <div className="p-4">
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
                    <p className="text-cream/50 text-xs leading-relaxed line-clamp-2">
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
        </div>

        {/* CTA to all projects */}
        <div className="text-center mt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-pink text-white font-extrabold text-sm px-8 py-3 rounded-full uppercase tracking-wide hover:bg-pink/80 transition-all hover:-translate-y-0.5"
          >
            Lihat Semua {projects.length} Project ✦
          </Link>
        </div>
      </div>
    </section>
  );
}
