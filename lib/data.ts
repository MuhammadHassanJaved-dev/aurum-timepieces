export interface Watch {
  id: number;
  name: string;
  slug: string;
  collection: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  hoverImage: string;
  badge?: string | null;
  description: string;
  longDescription: string;
  specs: { movement: string; case: string; water: string; crystal: string; strap: string };
  features: string[];
  inStock: boolean;
}

// ─────────────────────────────────────────────────
// IMAGE HELPER
// If you drop a file in public/images/ it takes priority.
// Otherwise Unsplash URL is used as fallback.
// To switch: change the LOCAL path below to the Unsplash URL
//   OR just drop matching file in public/images/
// ─────────────────────────────────────────────────
const IMG = {
  // Watch product shots  →  drop in public/images/ with these exact names
  w1:   "/images/watch-royal-chronograph.jpg",
  w1h:  "/images/watch-royal-chronograph-hover.jpg",
  w2:   "/images/watch-midnight-skeleton.jpg",
  w2h:  "/images/watch-midnight-skeleton-hover.jpg",
  w3:   "/images/watch-perpetual-calendar.jpg",
  w3h:  "/images/watch-perpetual-calendar-hover.jpg",
  w4:   "/images/watch-ocean-diver.jpg",
  w4h:  "/images/watch-ocean-diver-hover.jpg",
  w5:   "/images/watch-grande-complication.jpg",
  w5h:  "/images/watch-grande-complication-hover.jpg",
  w6:   "/images/watch-heritage-dress.jpg",
  w6h:  "/images/watch-heritage-dress-hover.jpg",

  // Collections
  cClassic:  "/images/collection-classic.jpg",
  cModern:   "/images/collection-modern.jpg",
  cSkeleton: "/images/collection-skeleton.jpg",
  cChrono:   "/images/collection-chronograph.jpg",
  cLimited:  "/images/collection-limited.jpg",

  // About gallery
  aAtelier:  "/images/about-atelier.jpg",
  aDial:     "/images/about-dial-detail.jpg",
  aMovement: "/images/about-movement.jpg",
  aHeritage: "/images/about-heritage.jpg",

  // Avatars
  avA: "/images/avatar-alexander.jpg",
  avI: "/images/avatar-isabella.jpg",
  avJ: "/images/avatar-james.jpg",
  avS: "/images/avatar-sophia.jpg",
};

// UNSPLASH FALLBACKS — used when no local image exists
export const FALLBACK: Record<string, string> = {
  "/images/watch-royal-chronograph.jpg":        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
  "/images/watch-royal-chronograph-hover.jpg":  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
  "/images/watch-midnight-skeleton.jpg":        "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80",
  "/images/watch-midnight-skeleton-hover.jpg":  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
  "/images/watch-perpetual-calendar.jpg":       "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
  "/images/watch-perpetual-calendar-hover.jpg": "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80",
  "/images/watch-ocean-diver.jpg":              "https://images.unsplash.com/photo-1590664863685-a99ef05e9f61?w=800&q=80",
  "/images/watch-ocean-diver-hover.jpg":        "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
  "/images/watch-grande-complication.jpg":      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80",
  "/images/watch-grande-complication-hover.jpg":"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
  "/images/watch-heritage-dress.jpg":           "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80",
  "/images/watch-heritage-dress-hover.jpg":     "https://images.unsplash.com/photo-1590664863685-a99ef05e9f61?w=800&q=80",
  "/images/collection-classic.jpg":   "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=900&q=80",
  "/images/collection-modern.jpg":    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&q=80",
  "/images/collection-skeleton.jpg":  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80",
  "/images/collection-chronograph.jpg":"https://images.unsplash.com/photo-1590664863685-a99ef05e9f61?w=900&q=80",
  "/images/collection-limited.jpg":   "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900&q=80",
  "/images/about-atelier.jpg":    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
  "/images/about-dial-detail.jpg":"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80",
  "/images/about-movement.jpg":   "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80",
  "/images/about-heritage.jpg":   "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
  "/images/avatar-alexander.jpg": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  "/images/avatar-isabella.jpg":  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  "/images/avatar-james.jpg":     "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  "/images/avatar-sophia.jpg":    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
};

// Smart image resolver — returns local path so you can override by dropping file in public/images
// The SmartImage component handles 404 fallback automatically
export function img(key: keyof typeof IMG): string {
  return IMG[key];
}

export const WATCHES: Watch[] = [
  {
    id: 1, slug: "royal-chronograph-i", name: "Royal Chronograph I", collection: "Classic",
    price: 24800, rating: 4.9, reviews: 128,
    image: IMG.w1, hoverImage: IMG.w1h,
    badge: "Bestseller",
    description: "Swiss automatic movement with 72-hour power reserve",
    longDescription: "The Royal Chronograph I represents the pinnacle of classical horology. Housing our in-house Calibre 1847, this masterpiece features a 72-hour power reserve, column-wheel chronograph mechanism, and a stunning guilloché dial finished by hand in our Geneva atelier. Every component is crafted from the finest materials, ensuring a timepiece that will endure for generations.",
    specs: { movement: "Swiss Automatic Cal.1847", case: "42mm 18k Rose Gold", water: "100m / 330ft", crystal: "Domed Sapphire AR", strap: "Alligator Leather" },
    features: ["72-hour power reserve", "Column-wheel chronograph", "Hand-guilloché dial", "COSC certified", "5-year warranty"],
    inStock: true,
  },
  {
    id: 2, slug: "midnight-skeleton", name: "Midnight Skeleton", collection: "Skeleton",
    price: 38500, rating: 5.0, reviews: 64,
    image: IMG.w2, hoverImage: IMG.w2h,
    badge: "New",
    description: "Open-worked tourbillon with hand-engraved movement",
    longDescription: "The Midnight Skeleton lays bare the soul of haute horlogerie. Every bridge, wheel, and jewel is visible through the skeletonised dial, each surface hand-bevelled and polished to mirror perfection. The flying tourbillon beats at the 6 o'clock position, defying gravity and convention in equal measure.",
    specs: { movement: "Manual Wind Tourbillon", case: "40mm Titanium", water: "50m / 165ft", crystal: "Flat Sapphire AR", strap: "Rubber & Titanium" },
    features: ["Flying tourbillon", "Hand-engraved movement", "Skeletonised dial", "Numbered edition of 50", "Certificate of authenticity"],
    inStock: true,
  },
  {
    id: 3, slug: "perpetual-calendar", name: "Perpetual Calendar", collection: "Modern",
    price: 52000, originalPrice: 58000, rating: 4.8, reviews: 89,
    image: IMG.w3, hoverImage: IMG.w3h,
    badge: "Limited",
    description: "Perpetual calendar with moon phase complication",
    longDescription: "The Perpetual Calendar embodies intellectual horological achievement. Programmed to account for leap years until 2100, it displays day, date, month and a precisely calibrated moon phase. The platinum case houses our Calibre 3000, one of the thinnest perpetual calendar movements ever created.",
    specs: { movement: "Swiss Auto Cal.3000", case: "41mm Platinum 950", water: "30m / 100ft", crystal: "Domed Sapphire AR", strap: "Crocodile Leather" },
    features: ["Perpetual calendar to 2100", "Precise moon phase", "1.2mm thin movement", "Platinum 950 case", "Lifetime calendar servicing"],
    inStock: true,
  },
  {
    id: 4, slug: "ocean-diver-pro", name: "Ocean Diver Pro", collection: "Chronograph",
    price: 18900, rating: 4.7, reviews: 213,
    image: IMG.w4, hoverImage: IMG.w4h,
    badge: null,
    description: "Professional diver with ceramic bezel and helium valve",
    longDescription: "Born from the deep, the Ocean Diver Pro is engineered for those who push boundaries below the surface. The unidirectional ceramic bezel, luminous indices, and helium escape valve make this an instrument of precision for professional divers. Water-resistant to 500 metres, it performs where others cannot.",
    specs: { movement: "Swiss Automatic", case: "44mm Steel / Ceramic", water: "500m / 1650ft", crystal: "Flat Sapphire AR", strap: "Rubber Diver" },
    features: ["500m water resistance", "Helium escape valve", "Ceramic bezel", "Lume Pro luminescence", "Screw-down crown"],
    inStock: true,
  },
  {
    id: 5, slug: "grande-complication", name: "Grande Complication", collection: "Limited Edition",
    price: 95000, rating: 5.0, reviews: 12,
    image: IMG.w5, hoverImage: IMG.w5h,
    badge: "Ultra Rare",
    description: "Minute repeater, perpetual calendar and rattrapante",
    longDescription: "The rarest and most complex piece ever to leave our atelier. The Grande Complication houses a minute repeater that chimes the hours, quarters and minutes on demand; a rattrapante split-seconds chronograph; and a perpetual calendar. Only 12 pieces will ever be made. Each is accompanied by a bespoke mahogany presentation box and a private atelier visit.",
    specs: { movement: "Manual Grande Complication", case: "39mm 18k White Gold", water: "30m / 100ft", crystal: "Domed Sapphire AR", strap: "Hand-stitched Alligator" },
    features: ["Minute repeater", "Rattrapante chronograph", "Perpetual calendar", "Edition of 12 worldwide", "Private atelier visit included"],
    inStock: true,
  },
  {
    id: 6, slug: "heritage-dress", name: "Heritage Dress", collection: "Classic",
    price: 12400, rating: 4.6, reviews: 175,
    image: IMG.w6, hoverImage: IMG.w6h,
    badge: null,
    description: "Ultra-thin dress watch with guilloché dial",
    longDescription: "Simplicity elevated to art. The Heritage Dress is our thinnest watch at just 5.9mm, housing a ultra-slim Swiss movement beneath a silver guilloché dial. The yellow gold case, polished to perfection, and the hand-stitched strap make this the definitive dress watch for those who understand that true luxury whispers.",
    specs: { movement: "Swiss Quartz Ultra-Slim", case: "38mm 18k Yellow Gold", water: "30m / 100ft", crystal: "Flat Sapphire", strap: "Hand-stitched Calf" },
    features: ["5.9mm total thickness", "Silver guilloché dial", "Ultra-slim movement", "Polished case", "2-year battery life"],
    inStock: true,
  },
];

export const COLLECTIONS = [
  { name: "Classic",         slug: "classic",         desc: "Timeless elegance rooted in horological tradition", count: 24, image: IMG.cClassic },
  { name: "Modern",          slug: "modern",          desc: "Contemporary design pushing the boundaries of craft", count: 18, image: IMG.cModern },
  { name: "Skeleton",        slug: "skeleton",        desc: "Architectural masterpieces revealing movement within", count: 12, image: IMG.cSkeleton },
  { name: "Chronograph",     slug: "chronograph",     desc: "Precision timing instruments for the discerning collector", count: 20, image: IMG.cChrono },
  { name: "Limited Edition", slug: "limited-edition", desc: "Exclusive pieces crafted in numbered series worldwide", count: 8,  image: IMG.cLimited },
];

export const ABOUT_GALLERY = [
  { src: IMG.aAtelier,  alt: "Watchmaking atelier" },
  { src: IMG.aDial,     alt: "Dial detail" },
  { src: IMG.aMovement, alt: "Swiss movement" },
  { src: IMG.aHeritage, alt: "Heritage piece" },
];

export const TESTIMONIALS = [
  { id: 1, name: "Alexander Rothschild", role: "Private Collector, London",   avatar: IMG.avA, rating: 5, text: "AURUM has redefined what I expect from a luxury timepiece. The Royal Chronograph sits on my wrist like it was made for me — because, in essence, it was.", watch: "Royal Chronograph I" },
  { id: 2, name: "Isabella Marchetti",   role: "Art Director, Milan",          avatar: IMG.avI, rating: 5, text: "The Midnight Skeleton is not merely a watch — it is a wearable sculpture. The craftsmanship rivals anything I have seen from the grandes maisons in Geneva.", watch: "Midnight Skeleton" },
  { id: 3, name: "James Harrington",    role: "Investment Banker, New York",  avatar: IMG.avJ, rating: 5, text: "Three years on, the Perpetual Calendar has appreciated 40% in value. Every morning I look at my wrist and feel immensely proud of this investment.", watch: "Perpetual Calendar" },
  { id: 4, name: "Sophia Vandenberg",   role: "Fashion Editor, Paris",        avatar: IMG.avS, rating: 5, text: "In fashion, details define the difference between good and extraordinary. AURUM understands this at a cellular level. Flawless in every dimension.", watch: "Heritage Dress" },
];

export const TIMELINE = [
  { year: "1847", event: "Founded in Geneva", desc: "Édouard Marchand opens his first atelier on Rue du Rhône, crafting pocket watches for European nobility." },
  { year: "1903", event: "The First Wristwatch", desc: "AURUM pioneers the transition from pocket to wrist watches, introducing the iconic Calibre I movement." },
  { year: "1962", event: "Royal Commission", desc: "Appointed as Official Timekeeper to three Royal Houses. The Grande Complication is born." },
  { year: "1998", event: "Tourbillon Masterpiece", desc: "Launch of the award-winning flying tourbillon that redefined haute horlogerie for a generation." },
  { year: "2024", event: "A New Era", desc: "AURUM enters its most ambitious chapter: blending centuries of tradition with contemporary vision." },
];

export const STATS = [
  { value: 1847,  suffix: "",   label: "Founded" },
  { value: 40000, suffix: "+",  label: "Timepieces Crafted" },
  { value: 98,    suffix: "%",  label: "Client Satisfaction" },
  { value: 120,   suffix: "+",  label: "Countries Served" },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
