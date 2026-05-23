import { SectionHeader } from "@/components/Destinations";

const tips = [
  {
    title: "Viza na Hati",
    body: "Wageni wengi wanahitaji viza ya utalii. Hakikisha pasipoti yako ina uhalali wa angalau miezi 6 na angalia mahitaji ya e-visa Tanzania.",
  },
  {
    title: "Fedha na Malipo",
    body: "Shilingi ya Tanzania (TZS) ni sarafu rasmi. Dola za Marekani zinakubalika katika maeneo mengi ya utalii; M-Pesa inapatikana pia.",
  },
  {
    title: "Afya na Usalama",
    body: "Pata chanjo zinazopendekezwa (k.m. homa ya manjano). Kunywa dawa za malaria ikiwa unatembelea maeneo ya malaria. Fuata mwongozo wa wana-safari.",
  },
  {
    title: "Usafiri",
    body: "Ndege za ndani zinaunganisha Dar, Arusha, Zanzibar na maeneo mengine. Safari za barabarani zinahitaji magari ya 4WD katika hifadhi.",
  },
  {
    title: "Utamaduni",
    body: "Heshimu tamaduni za wenyeji. Vaa mavazi ya heshima katika miji na maeneo ya kidini. Jifunze maneno machache ya Kiswahili — itafurahisha safari yako!",
  },
  {
    title: "Hifadhi ya Mazingira",
    body: "Usitobe taka, usimsumbue wanyama, na chagua watoa huduma wanaozingatia utalii endelevu. Tanzania inategemea asili yake.",
  },
];

export default function TravelGuide() {
  return (
    <section id="mwongozo" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Mwongozo wa Safari"
          title="Jiandae kwa Safari Bora"
          subtitle="Vidokezo muhimu kwa watalii wanaotembelea hifadhi, milima na visiwa vya Tanzania."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip, i) => (
            <article
              key={tip.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:border-safari-300 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-safari-100 font-display text-lg font-bold text-safari-700">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-stone-900">
                {tip.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{tip.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
