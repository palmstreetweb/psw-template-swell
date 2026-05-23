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
    img: "/images/surf-coach-kai-pismo-beach.jpg"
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
  steps: {
    heading: "How it works",
    items: [
      { num: "01", title: "Gear up", desc: "Meet us at the shoreline to get fitted for your wetsuit and matched with a board suited for your height and weight." },
      { num: "02", title: "Sand prep", desc: "Spend the first 15 minutes practicing paddling form, popup techniques, and ocean safety on the sand." },
      { num: "03", title: "Catch waves", desc: "Head out into the whitewater with coach Kai by your side guiding you onto your very first rides." }
    ]
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      { question: "Do I need to know how to swim?", answer: "Yes, you should be comfortable in the water and able to swim at least 25 yards. We stay in waist-deep water for beginner lessons, but confidence is key." },
      { question: "What is included in the lesson fee?", answer: "Every lesson includes a premium soft-top surfboard, a fitted rip-resistant wetsuit, and personalized safety and technique coaching." },
      { question: "What should I bring with me?", answer: "Just bring a swimsuit, towel, sunscreen, drinking water, and your stoke! We take care of all the heavy gear." },
      { question: "What happens if the weather is bad?", answer: "Safety is our priority. If surf conditions are unsafe, we will reschedule your lesson or provide a full refund." }
    ]
  },
  metadata: {
    title: "SWELL Surf School | Pismo Beach, CA",
    description: "Learn to surf with coach Kai at SWELL Surf School. Ocean safety, basic board handling, and green waves. Book a lesson today!",
    url: "https://swell.example",
    ogImage: "/images/hero.jpg"
  }
};

