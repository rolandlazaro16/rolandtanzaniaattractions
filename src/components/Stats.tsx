import { stats } from "@/data/attractions";

export default function Stats() {
  return (
    <section className="border-b border-stone-200 bg-white py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-bold text-safari-700 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-stone-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
