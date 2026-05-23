import Image from "next/image";
import {
  attractions,
  categoryLabels,
  type Attraction,
} from "@/data/attractions";

export default function Destinations() {
  return (
    <section id="vivutio" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Vivutio Vikuu"
          title="Maeneo Yasiyosahaulika"
          subtitle="Gundua hifadhi, milima na fukwe zinazofanya Tanzania kuwa kivutio cha utalii barani Afrika."
        />

        <div className="mt-16 space-y-24">
          {attractions.map((place, index) => (
            <DestinationCard key={place.id} place={place} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DestinationCard({
  place,
  reversed,
}: {
  place: Attraction;
  reversed: boolean;
}) {
  return (
    <article
      id={place.id}
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
        <Image
          src={place.image}
          alt={place.imageAlt}
          fill
          className="object-cover transition duration-700 hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-safari-800 backdrop-blur">
          {categoryLabels[place.category]}
        </span>
      </div>

      <div>
        <p className="text-sm font-medium uppercase tracking-wider text-ocean-700">
          {place.region}
        </p>
        <h3 className="mt-2 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          {place.name}
        </h3>
        <p className="mt-1 text-sm italic text-stone-500">{place.nameEn}</p>
        <p className="mt-5 leading-relaxed text-stone-600">{place.description}</p>

        <ul className="mt-6 space-y-2">
          {place.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-stone-700">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-safari-500" />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-xl bg-stone-100 px-4 py-3 text-sm text-stone-600">
          <span className="font-semibold text-stone-800">Wakati bora:</span>{" "}
          {place.bestTime}
        </p>
      </div>
    </article>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-safari-600">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-stone-600">{subtitle}</p>
    </div>
  );
}

export { SectionHeader };
