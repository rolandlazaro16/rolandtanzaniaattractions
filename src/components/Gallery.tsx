import Image from "next/image";
import { attractions } from "@/data/attractions";
import { SectionHeader } from "@/components/Destinations";

const extraImages = [
  {
    src: "https://images.unsplash.com/photo-1589552653529-499ae1e33785?w=800&q=85",
    alt: "Simba katika savana ya Tanzania",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1578894381162-e8c2d7e3ce3e?w=800&q=85",
    alt: "Pwani ya Zanzibar wakati wa jua kutua",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1609198092459-38c8c2c2b2e2?w=800&q=85",
    alt: "Mandhari ya milima ya Tanzania",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1535338472402-40d646f28c6e?w=800&q=85",
    alt: "Wanyamapori katika hifadhi ya taifa",
    span: "col-span-2",
  },
];

export default function Gallery() {
  return (
    <section id="maelezo" className="bg-stone-100 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Picha"
          title="Uzuri wa Tanzania"
          subtitle="Picha za kiwango cha juu zinazoonyesha utajiri wa asili, wanyamapori na pwani za nchi yetu."
        />

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {attractions.map((place) => (
            <a
              key={place.id}
              href={`#${place.id}`}
              className="group relative aspect-square overflow-hidden rounded-2xl md:aspect-[4/5]"
            >
              <Image
                src={place.image}
                alt={place.imageAlt}
                fill
                className="object-cover transition duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-transparent opacity-80 transition group-hover:opacity-90" />
              <p className="absolute bottom-4 left-4 right-4 font-display text-sm font-semibold text-white sm:text-base">
                {place.name.split(" ").slice(-2).join(" ")}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4 md:grid-rows-2">
          {extraImages.map((img) => (
            <div
              key={img.src}
              className={`relative aspect-square overflow-hidden rounded-2xl md:aspect-auto md:min-h-[200px] ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-stone-400">
          Picha kutoka Unsplash — zinatumika kwa madhumuni ya kuonyesha tu.
        </p>
      </div>
    </section>
  );
}
