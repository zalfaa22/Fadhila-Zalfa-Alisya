"use client";
import { motion } from "framer-motion";
import { profile } from "./data";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 text-center relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute w-96 h-96 rounded-full bg-pink opacity-10 blur-[100px] -top-20 -right-20" />
        <div className="absolute w-72 h-72 rounded-full bg-yellow opacity-10 blur-[80px] bottom-0 left-10" />
        <div className="absolute w-56 h-56 rounded-full bg-pink opacity-5 blur-[60px] top-1/2 left-1/4" />
      </div>

      {/* Decorative ornaments */}
      {[
        { text: "✿", cls: "top-[12%] left-[5%] text-6xl -rotate-12" },
        { text: "✦", cls: "top-[18%] right-[7%] text-7xl rotate-6" },
        { text: "❋", cls: "bottom-[18%] left-[7%] text-5xl -rotate-6" },
        { text: "✿", cls: "bottom-[12%] right-[5%] text-6xl rotate-12" },
        { text: "★", cls: "top-[48%] left-[2%] text-4xl" },
        { text: "✦", cls: "top-[45%] right-[2%] text-4xl" },
      ].map((d, i) => (
        <span
          key={i}
          className={`absolute opacity-10 text-yellow pointer-events-none select-none ${d.cls}`}
        >
          {d.text}
        </span>
      ))}

      {/* Available pill */}
      <motion.div
        {...fade(0)}
        className="inline-flex items-center gap-2 bg-pink text-white text-xs font-extrabold px-5 py-2 rounded-full mb-6 uppercase tracking-widest"
      >
        <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
        {profile.available ? "Open to Opportunities" : "Currently Busy"}
      </motion.div>

      {/* Title */}
      <motion.h1 {...fade(0.1)} className="font-dela leading-none tracking-tight mb-5">
        <span className="block text-pink-light text-2xl md:text-3xl mb-1">Hi, I&apos;m</span>
        <span className="block text-pink text-6xl md:text-8xl">FADHILA</span>
        <span
          className="block text-5xl md:text-7xl"
          style={{
            WebkitTextStroke: "2px #F5C842",
            color: "transparent",
          }}
        >
          ZALFA ALISYA
        </span>
        <span className="block text-cream text-xl md:text-3xl mt-2">
          {profile.tagline}
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        {...fade(0.2)}
        className="text-pink-light font-semibold italic text-sm mb-6"
      >
        ✿ Welcome to my humble corner of the internet ✿
      </motion.p>

      {/* Role badges */}
      <motion.div
        {...fade(0.3)}
        className="flex justify-center flex-wrap gap-2 mb-8"
      >
        <span className="border-2 border-pink text-pink text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wide">
          Frontend Dev
        </span>
        <span className="bg-yellow text-bg text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wide">
          Project Manager
        </span>
        <span className="border-2 border-pink-light text-pink-light text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wide">
          UI/UX Design
        </span>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        {...fade(0.4)}
        className="flex flex-wrap justify-center gap-3"
      >
        <a
          href="#experience"
          className="bg-pink text-white font-extrabold text-sm px-7 py-3 rounded-full uppercase tracking-wide hover:bg-pink/80 transition-all hover:-translate-y-0.5"
        >
          See My Work ✦
        </a>
        <a
          href="#contact"
          className="border-2 border-border text-cream font-extrabold text-sm px-7 py-3 rounded-full uppercase tracking-wide hover:border-yellow hover:text-yellow transition-all"
        >
          Let&apos;s Connect!
        </a>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        {...fade(0.5)}
        className="mt-10 flex flex-col items-center gap-1 text-pink-light text-xs font-bold opacity-50 animate-bounce"
      >
        <span>scroll down</span>
        <span>↓</span>
      </motion.div>
    </section>
  );
}