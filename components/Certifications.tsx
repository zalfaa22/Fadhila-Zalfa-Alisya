"use client";
import { motion } from "framer-motion";
import { certifications } from "./data";

export default function Certifications() {
  return (
    <section id="certifikasi" className="py-20 px-6 bg-bg">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest mb-3">
          Sertifikasi
        </span>
        <h2 className="font-dela text-4xl md:text-5xl mb-1">
          Sertifikat & <span className="text-pink">Pencapaian</span>
        </h2>
        <div className="w-12 h-1 bg-yellow rounded-full mb-8" />

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border-2 border-border rounded-2xl p-5 flex gap-3.5 items-start hover:border-yellow transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow flex items-center justify-center text-xl flex-shrink-0">
                {c.icon}
              </div>
              <div>
                <div className="font-extrabold text-sm text-cream leading-snug">{c.name}</div>
                <div className="text-cream/45 text-xs mt-1">{c.by}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}