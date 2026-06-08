"use client";
import { motion } from "framer-motion";
import { education } from "./data";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-bg2">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest mb-3">
          Education
        </span>
        <h2 className="font-dela text-4xl md:text-5xl mb-1">
          Riwayat <span className="text-pink">Pendidikan</span>
        </h2>
        <div className="w-12 h-1 bg-yellow rounded-full mb-8" />

        <div className="flex flex-col gap-4">
          {education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border-2 border-border rounded-2xl p-5 flex gap-4 items-start hover:border-yellow transition-colors"
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                  e.iconBg.includes("yellow")
                    ? "bg-yellow text-bg text-xs font-extrabold"
                    : "bg-pink"
                }`}
              >
                {e.icon}
              </div>
              <div>
                <div className="font-extrabold text-sm text-cream">{e.school}</div>
                <div className="text-pink-light text-xs my-0.5">{e.major}</div>
                <div className="text-cream/40 text-[11px] italic mb-1">{e.year}</div>
                {e.detail && (
                  <div className="text-cream/55 text-xs leading-relaxed">{e.detail}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}