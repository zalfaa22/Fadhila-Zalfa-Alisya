"use client";
import { motion } from "framer-motion";
import { profile } from "./data";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-bg2">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-pink rounded-3xl p-14 text-center relative overflow-hidden"
        >
          {/* Decorative */}
          <span className="absolute text-white/10 text-[9rem] top-[-2rem] right-[-1rem] font-dela pointer-events-none select-none">
            ✦
          </span>
          <span className="absolute text-white/10 text-[7rem] bottom-[-2rem] left-0 font-dela pointer-events-none select-none">
            ✿
          </span>

          <h2 className="font-dela text-3xl md:text-4xl text-white mb-3 relative">
            Let&apos;s Work Together! ✦
          </h2>
          <p className="text-white/85 leading-relaxed text-sm mb-8 relative max-w-md mx-auto">
            Punya project seru atau ingin berkolaborasi? Saya selalu excited untuk
            peluang baru dan percakapan yang inspiratif. Feel free to reach out!
          </p>

          <div className="flex justify-center flex-wrap gap-3 relative">
            <a
              href={`mailto:${profile.email}`}
              className="bg-white text-pink font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:bg-cream transition-colors"
            >
              ✉ Email Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/20 border-2 border-white/30 text-white font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:bg-black/35 transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black/20 border-2 border-white/30 text-white font-extrabold text-sm px-6 py-3 rounded-full uppercase tracking-wide hover:bg-black/35 transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}