"use client";

import { useState, useEffect } from "react";
import { navLinks } from "@/data/attractions";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${
              scrolled
                ? "bg-safari-600 text-white"
                : "bg-white/20 text-white backdrop-blur"
            }`}
          >
            TZ
          </span>
          <span
            className={`font-display text-lg font-semibold ${
              scrolled ? "text-stone-900" : "text-white"
            }`}
          >
            Tanzania Attractions
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-safari-600 ${
                scrolled ? "text-stone-600" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#vivutio"
          className={`hidden rounded-full px-5 py-2 text-sm font-semibold transition md:inline-flex ${
            scrolled
              ? "bg-safari-600 text-white hover:bg-safari-700"
              : "bg-white text-stone-900 hover:bg-stone-100"
          }`}
        >
          Gundua
        </a>

        <button
          type="button"
          aria-label="Menyu"
          className="p-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`block h-0.5 w-6 transition ${scrolled ? "bg-stone-800" : "bg-white"} ${open ? "translate-y-1.5 rotate-45" : "mb-1.5"}`}
          />
          <span
            className={`block h-0.5 w-6 transition ${scrolled ? "bg-stone-800" : "bg-white"} ${open ? "opacity-0" : "mb-1.5"}`}
          />
          <span
            className={`block h-0.5 w-6 transition ${scrolled ? "bg-stone-800" : "bg-white"} ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="border-t border-stone-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-stone-700 hover:text-safari-600"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
