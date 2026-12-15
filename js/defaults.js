// Default content. Used (1) by the admin "Load default data" button to seed
// Firestore the first time and (2) by the public site as a fallback when
// Firestore cannot be reached.

export const BUSINESS_NAME = "Smart-Mobile Car Wash";
export const DEFAULT_PHONE = "+260 974 286 757";
export const DEFAULT_WHATSAPP = "260974286757";

// Bookings are only accepted from phones inside this circle around Solwezi.
// Raise BOOKING_RADIUS_KM if customers in outer areas are being turned away.
export const SOLWEZI_CENTRE = { lat: -12.1733, lng: 26.3897 };
export const BOOKING_RADIUS_KM = 25;

export const VEHICLE_SIZES = [
  { key: "small", label: "Small car / Sedan" },
  { key: "suv", label: "SUV / Double cab" },
  { key: "van", label: "Van / Minibus" },
  { key: "truck", label: "Truck / Large" }
];

// Grass cutting is priced by the size of the yard.
export const YARD_SIZES = [
  { key: "small", label: "Small yard (town house)" },
  { key: "medium", label: "Medium yard (standard plot)" },
  { key: "large", label: "Large yard / big plot" }
];

// Tree cutting is priced by the size of the tree.
export const TREE_SIZES = [
  { key: "small", label: "Small tree (up to 3 m)" },
  { key: "medium", label: "Medium tree (3 – 8 m)" },
  { key: "large", label: "Large tree (over 8 m)" }
];

// Service categories, in the order they appear on the website.
// "sizes" = the category is priced per size (car, garden, trees); otherwise one price + unit (home).
// "noPriceNote" = shown on a sized service card while none of its sizes has a price yet.
export const CATEGORIES = [
  { key: "car", title: "Car care", short: "Car", icon: "bi-car-front-fill", sizes: VEHICLE_SIZES, sizeLabel: "Vehicle size" },
  { key: "home", title: "Home cleaning", short: "Home", icon: "bi-house-heart-fill", sizes: null },
  { key: "garden", title: "Garden & yard", short: "Garden", icon: "bi-flower1", sizes: YARD_SIZES, sizeLabel: "Yard size",
    noPriceNote: "Price depends on your yard – we confirm on WhatsApp" },
  { key: "trees", title: "Tree cutting", short: "Trees", icon: "bi-tree-fill", sizes: TREE_SIZES, sizeLabel: "Tree size",
    noPriceNote: "Price depends on the tree – we confirm on WhatsApp" }
];

export function categoryInfo(key) {
  return CATEGORIES.find((c) => c.key === key) || CATEGORIES[1];
}

// The size list for a category (VEHICLE_SIZES, YARD_SIZES, TREE_SIZES) or null for single-price categories.
export function sizesFor(category) {
  return categoryInfo(category).sizes;
}

export const DEFAULT_AREAS = [
  "Solwezi Town Centre",
  "Kandundu",
  "Kyawama",
  "Mushitala",
  "Kimasala",
  "Kapijimpanga",
  "Messengers",
  "Mitec",
  "Kansanshi"
];

export const DEFAULT_HOURS = "Monday – Saturday: 07:00 – 18:00\nSunday: by appointment";

export const DEFAULT_FAQ = [
  {
    q: "Do you really come to my home?",
    a: "Yes. We are a mobile service – we come to your home, office or yard anywhere in our service areas in Solwezi."
  },
  {
    q: "How do I book?",
    a: "Fill in the booking form on this page and tap “Send on WhatsApp”, or simply call or WhatsApp us on +260 974 286 757. We will confirm the time with you."
  },
  {
    q: "How much does it cost?",
    a: "Prices depend on the service and the size of your vehicle. You can see our current prices in the Services section. If you do not see a price for your vehicle or service, send us a message and we will tell you."
  },
  {
    q: "Which areas do you cover?",
    a: "We cover Solwezi Town Centre and nearby areas such as Kandundu, Kyawama, Mushitala, Kimasala, Kapijimpanga, Messengers, Mitec and Kansanshi. If your area is not listed, ask us – we may still come."
  },
  {
    q: "Do you also clean carpets and sofas?",
    a: "Yes. Besides cars, we clean sitting-room carpets and mats, sofas and seats at your home."
  },
  {
    q: "How much is grass cutting?",
    a: "Grass cutting is priced by the size of your yard – small, medium or large. Choose your yard size in the booking form to see the price. If you are not sure, tell us on WhatsApp and we will confirm."
  },
  {
    q: "Do you cut trees?",
    a: "Yes. We trim branches, prune and cut down trees in your yard, and clear away the branches. The price depends on the size of the tree – small, medium or large. If you are not sure, send us a photo on WhatsApp and we will confirm."
  },
  {
    q: "How do I pay?",
    a: "We confirm the price and payment options with you on WhatsApp when you book."
  }
];

const noCarPrices = () => ({ small: null, suv: null, van: null, truck: null });

// Prices are left empty on purpose – set your real prices in admin.html.
export const DEFAULT_SERVICES = [
  {
    id: "car-exterior",
    name: "Exterior wash",
    category: "car",
    description: "A careful hand wash of the outside of your car – body, wheels and windows.",
    bullets: ["Hand wash and rinse", "Wheels and tyres cleaned", "Windows and mirrors wiped", "Dried by hand"],
    active: true,
    order: 1,
    imageId: "",
    prices: noCarPrices()
  },
  {
    id: "car-interior",
    name: "Interior cleaning",
    category: "car",
    description: "We clean the inside so your car looks and feels fresh again.",
    bullets: ["Seats and floor vacuumed", "Dashboard and console wiped", "Door panels cleaned", "Inside windows wiped"],
    active: true,
    order: 2,
    imageId: "",
    prices: noCarPrices()
  },
  {
    id: "car-mats",
    name: "Car mats",
    category: "car",
    description: "A deep clean of your car mats – rubber or carpet.",
    bullets: ["Mats washed and scrubbed", "Dirt and stains lifted", "Dried before fitting back"],
    active: true,
    order: 3,
    imageId: "",
    prices: noCarPrices()
  },
  {
    id: "car-full",
    name: "Full package",
    category: "car",
    description: "Inside + outside + mats – the complete clean for your car.",
    bullets: ["Full exterior wash", "Full interior cleaning", "Car mats cleaned", "Best value"],
    active: true,
    order: 4,
    imageId: "",
    prices: noCarPrices()
  },
  {
    id: "home-carpets",
    name: "Sitting-room carpets & mats",
    category: "home",
    description: "We wash your sitting-room carpets and mats right at your home.",
    bullets: ["Deep wash at your doorstep", "Dust and stains lifted", "Fresh and clean again"],
    active: true,
    order: 5,
    imageId: "",
    price: null,
    unit: "per carpet"
  },
  {
    id: "home-sofas",
    name: "Sofas & seats",
    category: "home",
    description: "Fabric sofas and seats cleaned so your sitting room feels new.",
    bullets: ["Fabric seats cleaned", "Stains treated", "Fresh look and feel"],
    active: true,
    order: 6,
    imageId: "",
    price: null,
    unit: "per seat"
  },
  {
    id: "garden-grass",
    name: "Grass cutting",
    category: "garden",
    description: "We cut your lawn and yard grass neatly and clear away the cuttings.",
    bullets: ["Grass cut evenly", "Edges trimmed", "Cuttings raked and removed"],
    active: true,
    order: 7,
    imageId: "",
    prices: { small: null, medium: null, large: null }
  },
  {
    id: "trees-cutting",
    name: "Tree cutting",
    category: "trees",
    description: "We trim, prune or cut down trees in your yard and clear away the branches.",
    bullets: ["Branches trimmed and pruned", "Unwanted trees cut down", "Branches and logs cleared away"],
    active: true,
    order: 8,
    imageId: "",
    prices: { small: null, medium: null, large: null }
  }
];

// ---------- small shared helpers ----------

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

export function formatKwacha(value) {
  const n = Number(value);
  return "K" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function hasPrice(value) {
  return typeof value === "number" && isFinite(value) && value > 0;
}

export function digitsOnly(value) {
  return String(value ?? "").replace(/\D/g, "");
}

export function isSafeImage(dataUrl) {
  return typeof dataUrl === "string" && /^data:image\/(webp|jpeg|png);base64,/.test(dataUrl);
}
