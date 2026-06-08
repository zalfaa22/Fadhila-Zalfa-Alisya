"use client";
import { motion } from "framer-motion";
import { profile, skills } from "./data";

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-bg2">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-[200px_1fr] gap-10 items-start">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl border-[3px] border-pink aspect-[3/4] relative overflow-hidden">
              <img
                src="/foto.jpeg"
                alt="Fadhila Zalfa Alisya"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-3 left-3 bg-yellow text-bg text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase -rotate-3">
                ✦ Frontend Dev
              </div>
              <div className="absolute bottom-3 right-3 bg-yellow text-bg text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase rotate-2">
                UI/UX ✿
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="font-dela text-4xl text-yellow -rotate-2 inline-block mb-3">
              Hello!
            </div>
            <span className="block bg-pink text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full uppercase tracking-widest w-fit mb-4">
              About Me
            </span>

            <p className="text-cream/80 leading-relaxed text-sm mb-3">
              I&apos;m{" "}
              <strong className="text-pink-light font-extrabold">
                {profile.name}
              </strong>
              , mahasiswi{" "}
              <strong className="text-pink-light font-extrabold">
                Sistem Informasi Universitas Brawijaya
              </strong>{" "}
              yang passionate di bidang{" "}
              <strong className="text-pink-light font-extrabold">
                Frontend Development
              </strong>
              ,{" "}
              <strong className="text-pink-light font-extrabold">
                UI/UX Design
              </strong>
              , dan{" "}
              <strong className="text-pink-light font-extrabold">
                Project Management
              </strong>
              . Teliti, cepat dalam belajar, senang bekerja dalam tim, dan
              memiliki kemampuan komunikasi yang baik.
            </p>
            <p className="text-cream/80 leading-relaxed text-sm mb-5">
              Berdomisili di{" "}
              <strong className="text-pink-light font-extrabold">
                {profile.location}
              </strong>{" "}
              — Lulusan RPL SMK Telkom Malang dengan pengalaman real di industri
              teknologi sejak 2021.
            </p>

            {/* Contact links */}
            <div className="flex flex-col gap-2 mb-5">
              {[
                {
                  icon: "✉",
                  text: profile.email,
                  href: `mailto:${profile.email}`,
                },
                {
                  icon: "in",
                  text: "linkedin.com/in/fadhila-zalfa-alisya",
                  href: profile.linkedin,
                },
                {
                  icon: "gh",
                  text: "github.com/zalfaa22",
                  href: profile.github,
                },
              ].map((l) => (
                <a
                  key={l.icon}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-pink-light text-sm hover:text-yellow transition-colors"
                >
                  <span className="w-7 h-7 rounded-full bg-pink flex items-center justify-center text-white text-xs font-extrabold flex-shrink-0">
                    {l.icon}
                  </span>
                  {l.text}
                </a>
              ))}
            </div>

            {/* Skills */}
            <p className="font-dela text-base text-yellow mb-3">
              Technical Skills ✦
            </p>
            <div className="grid grid-cols-2 gap-3">
              {skills.map((s) => (
                <div
                  key={s.title}
                  className="bg-bg border-2 border-border rounded-xl p-3.5 hover:border-yellow transition-colors"
                >
                  <h4 className="font-dela text-sm text-yellow mb-2">
                    {s.icon} {s.title}
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold border ${
                          s.yellow
                            ? "bg-yellow/10 text-yellow border-yellow/25"
                            : "bg-pink/10 text-pink-light border-pink/25"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
