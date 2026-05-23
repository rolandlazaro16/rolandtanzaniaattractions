export default function Contact() {
  return (
    <section id="wasiliana" className="relative overflow-hidden py-24">
      <div
        className="absolute inset-0 bg-gradient-to-br from-safari-800 via-safari-700 to-ocean-800"
        aria-hidden
      />
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-safari-200">
          Wasiliana
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Panga Safari Yako Leo
        </h2>
        <p className="mt-3 text-safari-100">
          Wasiliana na wakala wa utalii au Bodi ya Utalii Tanzania kwa taarifa rasmi, viza, na mipango ya safari.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="https://www.tanzaniatourism.go.tz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-safari-800 transition hover:bg-stone-100"
          >
            Tovuti Rasmi ya Utalii
          </a>
          <a
            href="https://eservices.immigration.go.tz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-white/50 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Maombi ya Viza (e-Visa)
          </a>
        </div>

        <p className="mt-8 text-sm text-safari-100">
          Tanzania — Nchi ya Uhuru, Amani na Upendo. Karibu tembelea Afrika yetu nzuri.
        </p>
      </div>
    </section>
  );
}
