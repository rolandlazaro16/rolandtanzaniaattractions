import Image from "next/image";
import { site } from "@/data/attractions";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1523804479752-0c89a7b5182e?w=1920&q=90"
        alt="Mandhari ya Serengeti na wanyamapori, Tanzania"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900/70 via-stone-900/50 to-stone-900/80" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-32 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-safari-300">
          Karibu Tanzania
        </p>
        <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl">
          {site.tagline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-200 sm:text-xl">
          {site.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#vivutio"
            className="rounded-full bg-safari-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-safari-400"
          >
            {site.cta}
          </a>
          <a
            href="#maelezo"
            className="rounded-full border border-white/40 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            Soma Zaidi
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/60">
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
