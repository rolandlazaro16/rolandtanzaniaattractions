export const site = {
  title: "Tanzania Attractions",
  tagline: "Utalii wa Tanzania — Hifadhi, Milima na Bahari",
  subtitle:
    "Gundua uzuri wa asili wa Afrika Mashariki: wanyamapori wa Serengeti, kilele cha Kilimanjaro, volkano ya Ngorongoro, na fukwe za Zanzibar.",
  cta: "Anza Safari Yako",
} as const;

export type Attraction = {
  id: string;
  name: string;
  nameEn: string;
  region: string;
  category: "hifadhi" | "mlima" | "bahari" | "urithi";
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  bestTime: string;
};

export const attractions: Attraction[] = [
  {
    id: "serengeti",
    name: "Hifadhi ya Taifa ya Serengeti",
    nameEn: "Serengeti National Park",
    region: "Mara, Kaskazini",
    category: "hifadhi",
    description:
      "Serengeti ni moja ya hifadhi kubwa zaidi za wanyamapori duniani. Hapa utaona uhamiaji mkubwa wa wanyama (Great Migration), simba, tembo, chui, na nyumbu milioni katika savana ya kipekee.",
    highlights: [
      "Uhamiaji wa wanyama (Great Migration)",
      "Simba, chui na tembo",
      "Safari za magari na ndege",
      "UNESCO World Heritage Site",
    ],
    image:
      "https://images.unsplash.com/photo-1516423861074-a47c3d8c8313?w=1920&q=85",
    imageAlt: "Tembo katika savana ya Serengeti, Tanzania",
    bestTime: "Juni–Oktoba (uhamiaji); Disemba–Machi (wanyama wengi)",
  },
  {
    id: "kilimanjaro",
    name: "Mlima Kilimanjaro",
    nameEn: "Mount Kilimanjaro",
    region: "Kilimanjaro, Kaskazini-Mashariki",
    category: "mlima",
    description:
      "Kilele cha juu barani Afrika (5,895m). Kilimanjaro ni volkano iliyosimama na mlima unaopandwa zaidi duniani — mandhari ya theluji juu na misitu ya mvua chini.",
    highlights: [
      "Kilele cha juu barani Afrika",
      "Njia za kupanda: Machame, Marangu, Lemosho",
      "Mandhari kutoka savana hadi theluji",
      "Ikulu ya asili ya kipekee",
    ],
    image:
      "https://images.unsplash.com/photo-1652289315008-cd6298186592?w=1920&q=85",
    imageAlt: "Mlima Kilimanjaro na theluji juu ya mawingu",
    bestTime: "Januari–Mach; Juni–Oktoba (hali kavu)",
  },
  {
    id: "ngorongoro",
    name: "Kratoli ya Ngorongoro",
    nameEn: "Ngorongoro Conservation Area",
    region: "Arusha, Kaskazini",
    category: "urithi",
    description:
      "Kratoli kubwa iliyojaa wanyamapori — “Boma la Mungu”. Eneo la urithi wa dunia lenye wanyama wengi: pundamilia wachache, simba, tembo, na mandhari ya volkano ya kihistoria.",
    highlights: [
      "Kratoli kubwa yenye wanyama wengi",
      "Pundamilia wachache (endangered)",
      "Eneo la urithi wa dunia la UNESCO",
      "Safari ya siku nzima ndani ya kratoli",
    ],
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d0405fa?w=1920&q=85",
    imageAlt: "Wanyamapori katika kratoli ya Ngorongoro",
    bestTime: "Juni–Septemba; Disemba–Februari",
  },
  {
    id: "zanzibar",
    name: "Fukwe za Visiwa vya Zanzibar",
    nameEn: "Zanzibar Island Beaches",
    region: "Zanzibar, Bahari ya Hindi",
    category: "bahari",
    description:
      "Visiwa vya Zanzibar vinatoa fukwe nyeupe, maji ya turquoise, na utamaduni wa Kiswahili. Nungwi, Kendwa, na Paje ni vitovu vya utalii wa pwani, snorkeling, na historia ya Stone Town.",
    highlights: [
      "Fukwe nyeupe na maji ya buluu",
      "Stone Town — urithi wa UNESCO",
      "Snorkeling na vibwawa vya kobe",
      "Utamaduni, viungo na chakula cha pwani",
    ],
    image:
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfcb0?w=1920&q=85",
    imageAlt: "Fukwe ya Zanzibar na maji ya buluu ya Bahari ya Hindi",
    bestTime: "Juni–Oktoba (kiwango cha juu); Disemba–Februari",
  },
];

export const stats = [
  { value: "22", label: "Hifadhi za Taifa" },
  { value: "7", label: "Maeneo ya Urithi wa UNESCO" },
  { value: "1,430 km", label: "Pwani ya Bahari ya Hindi" },
  { value: "5,895 m", label: "Urefu wa Kilimanjaro" },
] as const;

export const navLinks = [
  { href: "#vivutio", label: "Vivutio" },
  { href: "#maelezo", label: "Maelezo" },
  { href: "#mwongozo", label: "Mwongozo" },
  { href: "#wasiliana", label: "Wasiliana" },
] as const;

export const categoryLabels: Record<Attraction["category"], string> = {
  hifadhi: "Hifadhi ya Taifa",
  mlima: "Mlima & Adventure",
  bahari: "Pwani & Bahari",
  urithi: "Urithi wa Dunia",
};
