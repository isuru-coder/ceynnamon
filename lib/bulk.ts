import { products } from "@/lib/catalog";

export type BulkSupplyProduct = {
  name: string;
  slug: string;
  format: string;
  description: string;
  moq: string;
  packaging: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export const bulkSupplyProducts: BulkSupplyProduct[] = [
  {
    name: "Ceylon Cinnamon Quills",
    slug: "ceylon-cinnamon-quills",
    format: "Alba, C5 special, C5, and selected export grades",
    description:
      "Hand-rolled Sri Lankan quills for premium retail packs, gifting ranges, specialty food-service, and spice importers.",
    moq: "From 25 kg by grade",
    packaging: "Inner poly, carton packs, pouch-ready options",
    image: "/images/ceynavera-heritage-pouches.png",
    imageAlt: "Ceynavera Ceylon cinnamon quill pouch formats",
    imagePosition: "center"
  },
  {
    name: "Ceylon Cinnamon Powder",
    slug: "ceylon-cinnamon-powder-bulk",
    format: "Fine ground Ceylon cinnamon powder",
    description:
      "Freshly milled powder for tea blends, bakery programs, wellness brands, beverage makers, and private label packing.",
    moq: "From 50 kg",
    packaging: "Food-service pouches, bulk bags, private label by request",
    image: "/images/ceynavera-cinnamon-tins.png",
    imageAlt: "Ceynavera Ceylon cinnamon powder portfolio",
    imagePosition: "center"
  },
  {
    name: "Cinnamon Leaf Oil",
    slug: "cinnamon-leaf-oil-bulk",
    format: "Steam-distilled aromatic oil",
    description:
      "Warm spice leaf oil for natural fragrance, soap, cosmetic formulation, and aromatherapy supply programs.",
    moq: "From 1 liter",
    packaging: "Aluminium bottles, HDPE drums, sample vials",
    image: "/images/ceynavera-leaf-oil.png",
    imageAlt: "Ceynavera cinnamon leaf oil bottles and cartons",
    imagePosition: "center"
  },
  {
    name: "Cinnamon Feathering",
    slug: "cinnamon-feathering-bulk",
    format: "Clean aromatic bark feathering",
    description:
      products.find((product) => product.slug === "cinnamon-feathering")?.longDescription ??
      "Aromatic bark trim from Ceylon cinnamon quill preparation for tea, extracts, spice grinding, and ingredient use.",
    moq: "From 25 kg",
    packaging: "5 kg and 25 kg cartons",
    image: "/images/sri-lanka-cinnamon-peeling.jpg",
    imageAlt: "Sri Lankan cinnamon bark feathering from quill preparation",
    imagePosition: "52% center"
  }
];

export const bulkInquiryStatuses = [
  "new",
  "contacted",
  "quoted",
  "negotiating",
  "won",
  "lost"
] as const;

export type BulkInquiryStatus = (typeof bulkInquiryStatuses)[number];
