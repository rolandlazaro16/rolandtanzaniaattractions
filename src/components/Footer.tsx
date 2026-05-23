import { navLinks } from "@/data/attractions";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-900 py-12 text-stone-400">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-semibold text-white">
              Tanzania Attractions
            </p>
            <p className="mt-1 text-sm">Kuonyesha uzuri wa utalii wa Tanzania</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm transition hover:text-safari-400"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-stone-800 pt-8 text-center text-xs">
          &copy; {year} Tanzania Attractions Showcase. Imejengwa kwa Next.js &amp; TypeScript.
        </p>
      </div>
    </footer>
  );
}
