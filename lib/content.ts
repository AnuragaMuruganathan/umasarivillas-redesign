import type { ImageName } from "./images";

export const bookingUrl = "https://umasarivilla.reserveonline.id/book/599";
export const whatsappUrl = "https://api.whatsapp.com/send?phone=6282237731818";
export const mapsUrl = "https://maps.app.goo.gl/YQeuSbPTHSejyHyTA";
export const reviewUrl = "https://www.tripadvisor.com/UserReviewEdit-g608496-d6752959-Umasari_Rice_Terrace_Villa-Tabanan_Bali.html";

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "Villas", href: "#villas" },
  { label: "Facilities", href: "#facilities" },
  { label: "Dining", href: "#dining" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const heroImages: { name: ImageName; alt: string }[] = [
  { name: "hero-pool", alt: "Riverside pool surrounded by tropical gardens at Umasari" },
  { name: "hero-rice", alt: "Illuminated pool beside Umasari's rice terraces at dusk" },
  { name: "hero-river", alt: "Traditional Balinese villa among the rice fields" },
];

export type Room = {
  name: string;
  image: ImageName;
  size: string;
  view: string;
  description: string;
  features: string[];
};

export const rooms: Room[] = [
  {
    name: "Riverside Suite",
    image: "riverside-suite",
    size: "62 m²",
    view: "Rice terrace and pool views",
    description: "The villa's most spacious stay, pairing contemporary comfort with Balinese details.",
    features: ["Furnished terrace", "Semi-open bathroom", "Shower and bathtub"],
  },
  {
    name: "Wooden House",
    image: "wooden-house",
    size: "57 m²",
    view: "Garden and pool views",
    description: "A spacious timber house with an authentic Balinese atmosphere.",
    features: ["Furnished terrace", "Private gazebo", "Semi-open bathroom"],
  },
  {
    name: "Suite",
    image: "suite",
    size: "42 m²",
    view: "Garden and rice terrace views",
    description: "Traditional Balinese touches, a generous terrace, and a private outdoor gazebo.",
    features: ["Large furnished terrace", "Private gazebo", "Semi-open bathroom"],
  },
  {
    name: "Joglo Villa",
    image: "joglo-villa",
    size: "36 m²",
    view: "Garden and rice terrace views",
    description: "Traditional Balinese furnishings with a choice of double or twin beds.",
    features: ["Furnished terrace", "Private gazebo", "Semi-open bathroom"],
  },
  {
    name: "Balinese House",
    image: "balinese-house",
    size: "30 m²",
    view: "Garden views",
    description: "A traditional Balinese house with the essential comforts for a restful stay.",
    features: ["Furnished terrace", "Traditional interiors", "Semi-open bathroom"],
  },
];

export const facilities = [
  { name: "Riverside Restaurant", text: "Fresh local ingredients and open-air views." },
  { name: "Yoga Hall", text: "A peaceful hall with private classes available." },
  { name: "Riverside Pool", text: "An infinity edge beside the gently flowing river." },
  { name: "Rice Terrace Pool", text: "A quiet pool surrounded by rice fields." },
  { name: "Garden Bungalow Pool", text: "A relaxed garden setting with Balinese furnishings." },
];

export const experiences: { name: string; text: string; image: ImageName }[] = [
  { name: "Dancing Lesson", text: "Experience Balinese dance at the villa.", image: "dancing" },
  { name: "Yoga", text: "Private classes with certified instructors.", image: "yoga" },
  { name: "Cooking Class", text: "A hands-on Balinese cooking experience.", image: "cooking" },
  { name: "The Wedding", text: "An intimate celebration among rice terraces.", image: "wedding" },
  { name: "Explore Bali by Bicycle", text: "Discover the surrounding countryside by bicycle.", image: "cycling" },
  { name: "Offering Making", text: "Discover the craft of Balinese offerings.", image: "offering" },
];

export const gallery: { image: ImageName; alt: string; className: string }[] = [
  { image: "hero-river", alt: "Traditional Joglo villa exterior", className: "gallery-main" },
  { image: "gallery-terrace", alt: "Path through Umasari's tropical garden", className: "gallery-wide" },
  { image: "gallery-pool", alt: "Warm timber bedroom with a canopy bed", className: "gallery-square" },
  { image: "dining", alt: "Garden pool beside tropical trees", className: "gallery-square" },
  { image: "wedding", alt: "Wedding bouquet at a Balinese celebration", className: "gallery-wide" },
];
