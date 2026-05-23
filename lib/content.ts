export interface Palette {
  name: string;
  accent: string;
  ink: string;
  onAccent: string;
}

export const PALETTES: Palette[] = [
  { name: "Surf",       accent: "#14A8B8", ink: "#0D2B30", onAccent: "#F6F7E0" }, // default ocean teal
  { name: "Coral",      accent: "#FF5A4D", ink: "#1A1A1A", onAccent: "#F6F7E0" },
  { name: "Sunbeam",    accent: "#FFC400", ink: "#1A1A1A", onAccent: "#1A1A1A" },
  { name: "Chartreuse", accent: "#C2CE4A", ink: "#1A1A1A", onAccent: "#1A1A1A" },
  { name: "Cobalt",     accent: "#2B6FE0", ink: "#0D1B33", onAccent: "#F6F7E0" },
  { name: "Sand",       accent: "#D8C3A8", ink: "#1A1A1A", onAccent: "#1A1A1A" },
  { name: "Slate",      accent: "#B9C0C7", ink: "#1A1A1A", onAccent: "#1A1A1A" }
];

export const BASE_COLOR = "#F6F7E0";

export const siteContent = {
  brand: {
    name: "SWELL"
  },
  nav: {
    links: [
      { label: "About", href: "#about" },
      { label: "Lessons", href: "#lessons" },
      { label: "Gallery", href: "#gallery" }
    ],
    cta: "Book a lesson"
  },
  hero: {
    lines: ["SURF", "SCHOOL"],
    // source: Pexels (free commercial)
    heroImg: "/images/hero.jpg",
    // source: Pexels (free commercial)
    waterImg: "/images/water.jpg"
  },
  instructor: {
    heading: "Meet your coach",
    body: "Meet Kai — a patient, stoked coach who reads the ocean like a map and gets first-timers standing up by day one. Safety first, fun always.",
    // source: Pexels (free commercial)
    img: "/images/instructor.jpg"
  },
  packages: {
    heading: "Lesson packages",
    items: [
      {
        label: "Beginner",
        desc: [
          "Ocean safety, board basics, and your first whitewater rides.",
          "Pop-up technique on the sand and in the water."
        ]
      },
      {
        label: "Intermediate",
        desc: [
          "Paddling out, catching green waves, and lineup etiquette."
        ]
      },
      {
        label: "Advanced",
        desc: [
          "Steeper drops, turns, and reading sets like a local.",
          "Optional coaching toward certification."
        ]
      }
    ]
  },
  testimonials: [
    { quote: "Stood up on my first day", name: "Laurie P." },
    { quote: "The calmest I've felt in the ocean", name: "Jamie K." },
    { quote: "Pure stoke, zero pressure", name: "Lindsey B." }
  ],
  gallery: {
    heading: "Gallery",
    imgPrefix: "gallery",
    // source: Pexels (free commercial)
    images: [
      "/images/gallery01.jpg",
      "/images/gallery02.jpg",
      "/images/gallery03.jpg",
      "/images/gallery04.jpg",
      "/images/gallery05.jpg"
    ]
  },
  marquee: "Chase the swell",
  footer: {
    brand: "SWELL",
    address: ["123 Shoreline Ave", "Pismo Beach, CA 93449"],
    phone: "805.555.0188",
    email: "hello@swell.example",
    built: "Built by Palm Street Web"
  },
  metadata: {
    title: "SWELL Surf School | Pismo Beach, CA",
    description: "Learn to surf with coach Kai at SWELL Surf School. Ocean safety, basic board handling, and green waves. Book a lesson today!",
    url: "https://swell.example",
    ogImage: "/images/hero.jpg"
  }
};

