export type Product = {
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  price: string;
  size: string;
  badge?: string;
  image: string;
  imagePosition?: string;
  notes: string[];
  uses: string[];
  specs: {
    label: string;
    value: string;
  }[];
};

export const products: Product[] = [
  {
    name: "Ceylon Cinnamon Sticks",
    slug: "ceylon-cinnamon-sticks",
    category: "Quills",
    description:
      "Hand-rolled Alba and C5 grade quills with a naturally sweet, delicate aroma.",
    longDescription:
      "Ceynnamon cinnamon sticks are sourced from small Sri Lankan growers and cured for a clean, fragrant cup or simmer. The quills are thin, layered, and easy to break by hand, which is one of the hallmarks of true Ceylon cinnamon.",
    price: "$18",
    size: "75 g pouch",
    badge: "Best seller",
    image: "/images/ceylon-cinnamon-peels.jpg",
    imagePosition: "center",
    notes: ["Citrus-sweet aroma", "Low-coumarin Ceylon variety", "Packed in resealable pouches"],
    uses: ["Tea and infusions", "Rice and curries", "Poached fruit", "Mulled drinks"],
    specs: [
      { label: "Origin", value: "Southern and Central Sri Lanka" },
      { label: "Grade", value: "Alba and C5 special lots" },
      { label: "Shelf life", value: "24 months from packing" }
    ]
  },
  {
    name: "Ceylon Cinnamon Powder",
    slug: "ceylon-cinnamon-powder",
    category: "Ground cinnamon",
    description:
      "Freshly milled Ceylon cinnamon powder for coffee, baking, smoothies, and oats.",
    longDescription:
      "Milled in small batches from fragrant Ceylon quills, this powder is designed for daily pantry use without the sharp heat of cassia. It blends smoothly into warm drinks and gives desserts a soft, rounded finish.",
    price: "$14",
    size: "100 g jar",
    badge: "Fresh milled",
    image: "/images/ceylon-cinnamon-powder.jpg",
    imagePosition: "center",
    notes: ["Fine texture", "Naturally warm sweetness", "Batch coded for freshness"],
    uses: ["Coffee and cacao", "Baking blends", "Breakfast bowls", "Wellness tonics"],
    specs: [
      { label: "Origin", value: "Sri Lankan Ceylon quills" },
      { label: "Texture", value: "Fine powder" },
      { label: "Packing", value: "Amber jar or food-service pouch" }
    ]
  },
  {
    name: "Cinnamon Leaf Oil",
    slug: "cinnamon-leaf-oil",
    category: "Essential oil",
    description:
      "Steam-distilled cinnamon leaf oil for aromatic, cosmetic, and formulation use.",
    longDescription:
      "Our cinnamon leaf oil is produced from carefully selected leaves and held for quality review before release. It is suited to professional buyers and makers who need a warm spice profile with clear documentation and responsible handling guidance.",
    price: "$22",
    size: "15 ml bottle",
    badge: "Aromatic grade",
    image: "/images/cinnamon-leaf-oil.jpg",
    imagePosition: "center",
    notes: ["Steam distilled", "Warm clove-cinnamon profile", "Documentation available for bulk lots"],
    uses: ["Aromatherapy blends", "Soap making", "Natural perfumery", "Formulation sampling"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Method", value: "Steam distillation" },
      { label: "Handling", value: "Dilute before topical use" }
    ]
  },
  {
    name: "Cinnamon Feathering",
    slug: "cinnamon-feathering",
    category: "Bulk ingredient",
    description:
      "Aromatic feathering from trimmed Ceylon cinnamon bark for tea, extracts, and spice blends.",
    longDescription:
      "Cinnamon feathering is the fine bark trim collected during quill preparation. Ceynnamon supplies clean, aromatic feathering for bulk tea houses, extract makers, spice mills, and brands that need dependable Ceylon cinnamon character at scale.",
    price: "Bulk quote",
    size: "5 kg and 25 kg cartons",
    badge: "Bulk ready",
    image: "/images/sri-lanka-cinnamon-peeling.jpg",
    imagePosition: "52% center",
    notes: ["Efficient ingredient format", "Strong aromatic yield", "Export documentation available"],
    uses: ["Tea blends", "Extract production", "Spice grinding", "Food-service infusions"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Format", value: "Clean bark feathering" },
      { label: "MOQ", value: "Available by request" }
    ]
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const blogPosts = [
  {
    slug: "ceylon-vs-cassia",
    title: "Ceylon Cinnamon vs Cassia: What Premium Buyers Should Know",
    excerpt:
      "A practical guide to aroma, texture, coumarin levels, and why true Ceylon cinnamon behaves differently in daily wellness rituals.",
    date: "March 18, 2026",
    category: "Education",
    image: "/images/ceylon-cinnamon-spices.jpg",
    imageAlt: "Ceylon cinnamon sticks and powder for true cinnamon education"
  },
  {
    slug: "how-cinnamon-quills-are-made",
    title: "How Ceylon Cinnamon Quills Are Peeled, Rolled, and Cured",
    excerpt:
      "Inside the craft behind thin, layered Sri Lankan quills, from careful bark selection to patient drying and grading.",
    date: "April 7, 2026",
    category: "Process",
    image: "/images/sri-lanka-cinnamon-peeling.jpg",
    imageAlt: "Sri Lankan Ceylon cinnamon peeling and quill preparation"
  },
  {
    slug: "bulk-cinnamon-sourcing",
    title: "A Bulk Buyer Checklist for Sri Lankan Cinnamon",
    excerpt:
      "Questions to ask before placing a wholesale order, including grade, moisture, packing, traceability, and documentation.",
    date: "May 22, 2026",
    category: "Bulk supply",
    image: "/images/sri-lanka-cinnamon-bark.jpg",
    imageAlt: "Sri Lankan Ceylon cinnamon bark prepared for bulk sourcing"
  }
];
