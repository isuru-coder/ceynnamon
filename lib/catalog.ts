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
  specs: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    name: "Heritage Ceylon Cinnamon Sticks",
    slug: "heritage-ceylon-cinnamon-sticks",
    category: "Cinnamon sticks",
    description: "True Ceylon cinnamon quills in refined, resealable heritage pouches.",
    longDescription:
      "A shelf-ready expression of Sri Lanka's most distinctive spice. Thin, layered Ceylon cinnamon quills are selected for their gentle sweetness and packed in elegant pouches designed for everyday rituals, gifting and specialty retail.",
    price: "Shop on Shopify",
    size: "50 g and 100 g",
    badge: "Signature",
    image: "/images/ceynavera-heritage-pouches.png",
    imagePosition: "center",
    notes: ["Thin, layered true cinnamon", "Warm, delicate aroma", "Resealable heritage pouches"],
    uses: ["Tea and infusions", "Curries and rice", "Desserts", "Gifting"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Botanical name", value: "Cinnamomum verum" },
      { label: "Available sizes", value: "50 g and 100 g" }
    ]
  },
  {
    name: "Ceylon Cinnamon Gift Carton",
    slug: "ceylon-cinnamon-gift-carton",
    category: "Gift collection",
    description: "Hand-rolled Ceylon cinnamon sticks in a presentation carton inspired by craft.",
    longDescription:
      "A giftable carton that places the hands behind Ceylon cinnamon at the centre of the story. The windowed pack reveals the natural quills inside while the tactile paper, botanical illustration and cord closure create a memorable shelf presence.",
    price: "Shop on Shopify",
    size: "50 g",
    badge: "Gift ready",
    image: "/images/ceynavera-gift-carton.png",
    imagePosition: "center",
    notes: ["Presentation-ready format", "Visible natural quills", "Sri Lankan craft story"],
    uses: ["Corporate gifting", "Host gifts", "Premium hampers", "Specialty retail"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Product", value: "Ceylon cinnamon sticks" },
      { label: "Net weight", value: "50 g" }
    ]
  },
  {
    name: "Ceylon Cinnamon Powder Tins",
    slug: "ceylon-cinnamon-powder-tins",
    category: "Ground cinnamon",
    description: "Finely ground Ceylon cinnamon in collectible, copper-finished pantry tins.",
    longDescription:
      "Fragrant Ceylon cinnamon powder in a durable pantry format designed to protect aroma and elevate the everyday ritual. The warm copper lid and illustrated label make the tins feel at home in considered kitchens and premium retail displays.",
    price: "Shop on Shopify",
    size: "50 g and 100 g",
    badge: "Pantry essential",
    image: "/images/ceynavera-cinnamon-tins.png",
    imagePosition: "center",
    notes: ["Fine, versatile texture", "Warm natural sweetness", "Reusable metal tins"],
    uses: ["Coffee and cacao", "Baking", "Breakfast bowls", "Spice blends"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Format", value: "Fine ground powder" },
      { label: "Available sizes", value: "50 g and 100 g" }
    ]
  },
  {
    name: "Ceylon Cinnamon Leaf Oil",
    slug: "ceylon-cinnamon-leaf-oil",
    category: "Aromatic oil",
    description: "Steam-distilled cinnamon leaf oil in retail and discovery sizes.",
    longDescription:
      "A warm, aromatic leaf oil distilled in Sri Lanka and presented in amber glass with protective cartons. The 10 ml and 30 ml formats suit discovery, formulation sampling and carefully guided aromatic use.",
    price: "Shop on Shopify",
    size: "10 ml and 30 ml",
    badge: "Steam distilled",
    image: "/images/ceynavera-leaf-oil.png",
    imagePosition: "center",
    notes: ["Steam-distilled leaf oil", "Protective amber glass", "Warm spice aroma"],
    uses: ["Aromatic blends", "Soap making", "Natural perfumery", "Formulation samples"],
    specs: [
      { label: "Origin", value: "Sri Lanka" },
      { label: "Method", value: "Steam distillation" },
      { label: "Available sizes", value: "10 ml and 30 ml" }
    ]
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
