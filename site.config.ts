import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "MkAutoSpa",
  shortName: "Mk Auto Spa",
  tagline: "Mobile detailing across the GTA. We come to you, and give your car the treatment it deserves.",
  category: "Mobile auto detailing",
  schemaType: "AutomotiveBusiness",
  area: "GTA, ON",
  siteUrl: "https://mk-auto-spa-ca.vercel.app",

  theme: {
    tone: "navy",
    preset: "barber-bold",
    colors: { accent: "#1e6fd9" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Mobile detailing across the GTA",
    headline: "Give your car the treatment it deserves",
    subhead: "MkAutoSpa is a mobile detailing service that comes to you anywhere in the GTA, offering interior and exterior details, paint correction, tints, headlight restoration and engine shampoo. Book online or DM to book.",
    primaryCta: { label: "Book online", href: "https://mkautospa.setmore.com" },
    images: [
      { src: "/images/post-1.jpg", alt: "Blue Mazda 3 after a Gold Package detail", width: 3072, height: 4096 },
      { src: "/images/post-3.jpg", alt: "Silver Acura RDX detailed with the Gold Package", width: 3072, height: 4096 },
      { src: "/images/post-5.jpg", alt: "Interior of a Honda Civic after a Silver Package detail", width: 3072, height: 4096 },
    ],
    secondaryCta: { label: "See our work", href: "#gallery" },
  },

  highlights: [
    "Mobile, we come to you",
    "Paint correction",
    "Tints",
    "Headlight restoration",
    "Engine shampoo",
  ],

  about: {
    title: "Mobile detailing, we come to you",
    body: [
      "MkAutoSpa brings professional mobile detailing to drivers across the GTA, from Gold Package details on cars like the Mazda 3, Honda Civic, Lexus NX and BMW X5 to interior Silver Package details.",
      "Services include paint correction, tints, headlight restoration and engine shampoo. A 30% deposit is required when booking.",
    ],
    image: { src: "/images/post-7.jpg", alt: "Interior of a BMW X5 after detailing", width: 3072, height: 4096 },
  },

  menu: {
    label: "Services",
    title: "Detailing services",
    variant: "list",
    showPrices: false,
    priceNote: "Book online or send a DM to ask about packages and prices. A 30% deposit is required.",
    groups: [
      {
        title: "Detail packages",
        items: [
          { name: "Gold Package", description: "A full detail for your car, inside and out." },
          { name: "Silver Package", description: "Interior detailing to refresh your cabin." },
          { name: "Bronze Package", description: "A lighter detail to keep your car looking its best." },
        ],
      },
      {
        title: "Add on services",
        items: [
          { name: "Paint correction", description: "Restore clarity and shine to your paint." },
          { name: "Tints", description: "Window tinting for your vehicle." },
          { name: "Headlight restoration", description: "Bring cloudy headlights back to clarity." },
          { name: "Engine shampoo", description: "A clean, refreshed engine bay." },
        ],
      },
    ],
    footnote: "Mobile service across the GTA. Book online or DM to book. A 30% deposit is required.",
  },

  gallery: {
    title: "Recent details",
    items: [
      { src: "/images/post-1.jpg", width: 3072, height: 4096, alt: "Blue Mazda 3 after a Gold Package detail", caption: "Mazda 3, Gold Package", href: "https://www.instagram.com/p/DhLiPBXG43W/" },
      { src: "/images/post-2.jpg", width: 3072, height: 4096, alt: "White Honda Civic after a Gold Package detail", caption: "Honda Civic, Gold Package", href: "https://www.instagram.com/p/DhJr4g-GiJR/" },
      { src: "/images/post-3.jpg", width: 3072, height: 4096, alt: "Silver Acura RDX after a Gold Package detail", caption: "Acura RDX, Gold Package", href: "https://www.instagram.com/p/Dg28-semyKG/" },
      { src: "/images/post-4.jpg", width: 3072, height: 4096, alt: "White Toyota Sienna minivan after a Gold Package detail", caption: "Toyota Sienna, Gold Package", href: "https://www.instagram.com/p/Dgx9BM7Gtdd/" },
      { src: "/images/post-5.jpg", width: 3072, height: 4096, alt: "Interior of a Honda Civic after a Silver Package detail", caption: "Honda Civic, Silver interior", href: "https://www.instagram.com/p/DgdTR9Ymuhl/" },
      { src: "/images/post-6.jpg", width: 3072, height: 4096, alt: "Grey Lexus NX after a Gold Package detail", caption: "Lexus NX, Gold Package", href: "https://www.instagram.com/p/DgXw0S4kbiL/" },
      { src: "/images/post-7.jpg", width: 3072, height: 4096, alt: "Interior of a BMW X5 after detailing", caption: "BMW X5, Gold Package", href: "https://www.instagram.com/p/DgLXXIrGlJS/" },
      { src: "/images/post-8.jpg", width: 3072, height: 4096, alt: "Black Audi S8 sedan after a Gold Package detail", caption: "Audi S8, Gold Package", href: "https://www.instagram.com/p/DhLsg6oGufE/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "mkautospa",
    embeds: ["https://www.instagram.com/p/DhLiPBXG43W/", "https://www.instagram.com/p/DhJr4g-GiJR/", "https://www.instagram.com/p/DhLsg6oGufE/"],
  },

  order: {
    label: "Book",
    title: "Book your detail",
    intro: "Book on our booking page or send a DM to book your appointment. We come to you across the GTA. A 30% deposit is required.",
    headerCtaLabel: "Book",
    dmMessage: "Hi MkAutoSpa! I would like to book a detail.\nVehicle:\nPackage or service:\nDate:\nLocation:",
    links: [
      { label: "Book online", href: "https://mkautospa.setmore.com" },
      { label: "DM to book", href: "https://ig.me/m/mkautospa" },
    ],
    note: "GTA, ON. Mobile service. A 30% deposit is required.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Book on our booking page, or DM us to book your appointment." },
    { q: "Do you come to me?", a: "Yes. MkAutoSpa is a mobile detailing service and we come to you." },
    { q: "Is a deposit required?", a: "Yes. A 30% deposit is required." },
    { q: "What services do you offer?", a: "Mobile detailing, paint correction, tints, headlight restoration and engine shampoo." },
    { q: "Where do you serve?", a: "Across the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "GTA, ON (mobile)",
    phone: "416-558-7826",
    email: "MkAutoSpa@gmail.com",
    socials: [
    ],
  },

  seo: {
    title: "MkAutoSpa | Mobile auto detailing across the GTA",
    description: "Mobile detailing across the GTA that comes to you: Gold, Silver and Bronze detail packages, paint correction, tints, headlight restoration and engine shampoo. Book online or DM to book.",
    keywords: ["mobile detailing GTA", "car detailing GTA", "paint correction GTA", "MkAutoSpa"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
