"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

const links = [
  "About",
  "Education",
  "Experience",
  "Projects",
  "Certifikasi",
  "Contact",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-10 py-4 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div className="font-dela text-pink text-lg tracking-wide">
        fad.zalfa<span className="text-yellow">✦</span>
      </div>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-6 list-none">
        {links.map((l) => (
          <li key={l}>
            <a
              href={`#${l.toLowerCase()}`}
              className="text-pink-light text-xs font-extrabold uppercase tracking-widest hover:text-yellow transition-colors duration-200"
            >
              {l}
            </a>
          </li>
        ))}
      </ul>

      {/* {mounted && (
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-pink hover:text-yellow transition-colors text-lg"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      )} */}

      {/* Mobile hamburger */}
      <button
        className="md:hidden text-pink text-xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-bg2 border-b border-border flex flex-col items-center py-4 gap-4 md:hidden">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-pink-light text-sm font-extrabold uppercase tracking-widest hover:text-yellow transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
