"use client";
import { motion } from "framer-motion";
import { experiences } from "./data";

function ExpItem({
  role, place, year, desc, isNew,
}: {
  role: string; place: string; year: string; desc: string; isNew?: boolean;
}) {
  return (
    <div className="border-l-[3px] border-pink pl-4 mb-5 last:mb-0">
      <div className="font-extrabold text-sm text-cream flex items-center gap-1.5 flex-wrap">
        {role}
        {isNew && (
          <span className="bg-pink text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wide">
            ✦ New
          </span>
        )}
      </div>
      <div className="text-pink-light text-xs my-0.5">{place}</div>
      <div className="text-cream/40 text-[11px] italic mb-1.5">{year}</div>
      <div className="text-cream/55 text-xs leading-relaxed">{desc}</div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 bg-bg">
      <div className="max-w-4xl mx-auto">
        <span className="inline-block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest mb-3">
          Experience
        </span>
        <h2 className="font-dela text-4xl md:text-5xl mb-1">
          Pengalaman <span className="text-pink">Kerja</span>
        </h2>
        <div className="w-12 h-1 bg-yellow rounded-full mb-8" />

        <div className="grid md:grid-cols-2 gap-5">
          {/* Professional */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card border-2 border-border rounded-2xl p-6 hover:border-pink transition-colors"
          >
            <div className="font-dela text-sm text-yellow mb-5 flex items-center gap-1.5">
              💼 Profesional
            </div>
            {experiences.professional.map((e) => (
              <ExpItem key={e.role + e.year} {...e} />
            ))}
          </motion.div>

          {/* Organization */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card border-2 border-border rounded-2xl p-6 hover:border-pink transition-colors"
          >
            <div className="font-dela text-sm text-yellow mb-5 flex items-center gap-1.5">
              🏛 Organisasi & Kampus
            </div>
            {experiences.organization.map((e) => (
              <ExpItem key={e.role + e.year} {...e} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}