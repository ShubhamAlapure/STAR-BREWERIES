export interface Product {
  id: number;
  code: string;
  name: string;
  tags: string;
  desc: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  { id: 1, code: "01", name: "STAR ESPRESSO", tags: "Rich · Dark · Intense", desc: "A double shot pulled to order — deep cocoa and toasted hazelnut with a syrupy finish.", price: 180 },
  { id: 2, code: "02", name: "CELESTIAL LATTE", tags: "Smooth · Creamy · Balanced", desc: "Silky steamed milk poured over espresso, rounded out with a whisper of vanilla bean.", price: 240 },
  { id: 3, code: "03", name: "NEBULA COLD BREW", tags: "Bold · Refreshing · Silky", desc: "Eighteen hours of slow extraction, for a coffee that's smooth and never bitter.", price: 260 },
  { id: 4, code: "04", name: "COSMIC MOCHA", tags: "Chocolate · Espresso · Velvety", desc: "Dark chocolate folded into espresso and steamed milk, finished with cocoa dust.", price: 280 },
];

export interface MenuItem {
  name: string;
  desc: string;
  price: number;
  dietary?: "V" | "VG" | "GF";
}

export const MENU: Record<string, MenuItem[]> = {
  Espresso: [
    { name: "Star Espresso", desc: "Double shot, deep chocolate notes.", price: 180, dietary: "VG" },
    { name: "Espresso Macchiato", desc: "A stain of steamed milk foam.", price: 190, dietary: "V" },
    { name: "Cortado", desc: "Equal parts espresso and warm milk.", price: 210, dietary: "V" },
  ],
  Coffee: [
    { name: "Celestial Latte", desc: "Silky espresso with steamed milk.", price: 240, dietary: "V" },
    { name: "Cappuccino", desc: "Thick microfoam, dusted cocoa.", price: 220, dietary: "V" },
    { name: "Flat White", desc: "Ristretto shots, velvet-textured milk.", price: 230, dietary: "V" },
  ],
  "Cold Brew": [
    { name: "Nebula Cold Brew", desc: "18-hour slow brewed cold coffee.", price: 260, dietary: "VG" },
    { name: "Cold Brew Tonic", desc: "Cold brew over citrus tonic.", price: 280, dietary: "VG" },
    { name: "Vanilla Oat Cold Brew", desc: "Oat milk, house vanilla syrup.", price: 290, dietary: "VG" },
  ],
  Tea: [
    { name: "Jasmine Silver Tip", desc: "Delicate, floral, hand-picked.", price: 200, dietary: "VG" },
    { name: "Masala Chai", desc: "Slow-simmered spice blend.", price: 170, dietary: "V" },
    { name: "Matcha Latte", desc: "Ceremonial-grade, steamed milk.", price: 250, dietary: "V" },
  ],
  Bakery: [
    { name: "Butter Croissant", desc: "Laminated 36 hours, baked fresh.", price: 150, dietary: "V" },
    { name: "Almond Biscotti", desc: "Twice-baked, roasted almonds.", price: 120, dietary: "VG" },
    { name: "Dark Cocoa Loaf", desc: "Single-origin cocoa, sea salt.", price: 160, dietary: "VG" },
  ],
  Signature: [
    { name: "The Star Signature", desc: "Espresso, caramel, steamed milk, chocolate.", price: 320 },
    { name: "Cosmic Mocha", desc: "Chocolate, espresso, velvety milk.", price: 280 },
    { name: "Ember Affogato", desc: "Vanilla bean gelato, hot espresso.", price: 260 },
  ],
};

export const TESTIMONIALS = [
  { quote: "STAR Breweries completely changed my morning coffee routine.", name: "AARAV", role: "Regular, Pune" },
  { quote: "Beautiful atmosphere. Exceptional coffee. I bring my laptop and never leave.", name: "RHEA", role: "Product Designer" },
  { quote: "The cold brew is seriously addictive — eighteen hours, you can taste it.", name: "KABIR", role: "Regular, Pune" },
  { quote: "Every cup genuinely tastes considered. Rare, at this scale.", name: "MEERA", role: "Barista Trainer" },
];

export const STORY = [
  {
    n: "01",
    k: "SOURCE",
    h: "Exceptional beans begin at exceptional places.",
    c: "from-[#2E4433] to-[#12190F]",
    img: "/images/story_source.jpg",
    details: {
      tagline: "High-Altitude Single-Origin Sourcing",
      location: "Yirgacheffe & Sidama High-Altitude Farms (1,900m - 2,200m)",
      description: "Our beans are hand-selected from volcanic soil farmlands where cool mountain air slows cherry maturation, concentrating natural sugars and creating complex floral and stone-fruit aromatics.",
      metrics: [
        { label: "Elevation", value: "2,100 m" },
        { label: "Harvest", value: "Hand-picked Peak" },
        { label: "Moisture", value: "11.2%" },
        { label: "Cupping Score", value: "91.5 / 100" }
      ]
    }
  },
  {
    n: "02",
    k: "ROAST",
    h: "Precision roasting unlocks what the bean was meant to become.",
    c: "from-[#5A2E17] to-[#1C0D06]",
    img: "/images/story_roast.jpg",
    details: {
      tagline: "Small-Batch Cast-Iron Drum Roasting",
      location: "STAR Micro-Roastery, Pune",
      description: "Roasting is an art of thermodynamics. We profile each harvest in 12kg micro-batches, precise to 0.5°C, ensuring caramelization without burning subtle origin notes.",
      metrics: [
        { label: "Roast Level", value: "Medium-Light (Agtron 65)" },
        { label: "First Crack", value: "8m 45s" },
        { label: "Drop Temp", value: "204 °C" },
        { label: "Batch Size", value: "12 kg" }
      ]
    }
  },
  {
    n: "03",
    k: "BREW",
    h: "Temperature. Time. Technique.",
    c: "from-[#4A2E1F] to-[#150D0A]",
    img: "/images/story_brew.jpg",
    details: {
      tagline: "Multi-Method Artisanal Extraction",
      location: "Espresso Bar & Slow Pour Bar",
      description: "Water composition, grind distribution, and extraction time are calibrated every morning. From 9-bar espresso extraction to 3-minute Chemex pour-overs, every variable is controlled.",
      metrics: [
        { label: "Water Temp", value: "93.5 °C" },
        { label: "Brew Ratio", value: "1 : 16.5" },
        { label: "Extraction Time", value: "2m 45s" },
        { label: "Pressure", value: "9.2 Bar" }
      ]
    }
  },
  {
    n: "04",
    k: "EXPERIENCE",
    h: "Finally, the moment it reaches your cup.",
    c: "from-[#C17A3D] to-[#2A1508]",
    img: "/images/story_experience.jpg",
    details: {
      tagline: "Velvety Micro-Foam & Flavor Harmony",
      location: "Your Table at STAR Breweries",
      description: "Served in heated double-walled ceramic cups at 65°C. Thick silky crema, rich cocoa sweetness, and a lingering floral finish crafted for mindful appreciation.",
      metrics: [
        { label: "Serving Temp", value: "65 °C" },
        { label: "Tasting Notes", value: "Dark Cocoa, Hazelnut, Berries" },
        { label: "Texture", value: "Silky Velvet" },
        { label: "Finish", value: "Long & Sweet" }
      ]
    }
  },
];

export const LOCATIONS = [
  { city: "Pune", area: "Koregaon Park", hours: "8:00 AM — 11:00 PM", lat: 18.5362, lng: 73.8939 },
  { city: "Mumbai", area: "Bandra West", hours: "7:30 AM — 11:30 PM", lat: 19.0596, lng: 72.8295 },
  { city: "Bengaluru", area: "Indiranagar", hours: "8:00 AM — 11:00 PM", lat: 12.9719, lng: 77.6412 },
];

export const CUP_LABELS = [
  { key: "AROMA", title: "Aroma", body: "Notes of dark cocoa, toasted hazelnut and a trace of stone fruit — evident before the first sip." },
  { key: "BODY", title: "Body", body: "Full and syrupy, built through slow extraction and a precise grind for weight without heaviness." },
  { key: "ROAST", title: "Roast", body: "Medium-dark, roasted in small batches to protect the bean's natural sweetness." },
  { key: "ORIGIN", title: "Origin", body: "Single-origin lots sourced directly from eight growing regions, traceable to the farm." },
];

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Our Coffee", to: "/coffee" },
  { label: "Experience", to: "/#experience" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];
