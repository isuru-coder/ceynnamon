export type StorefrontProduct = {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  productType: "retail" | "bulk" | "both";
  price: number | null;
  currency: string;
  displayPrice: string;
  badge?: string;
  weight: string | null;
  stockQuantity: number;
  moq: number | null;
  origin: string;
  grade: string | null;
  isFeatured: boolean;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  notes: string[];
  uses: string[];
  specs: {
    label: string;
    value: string;
  }[];
};

export type CartProduct = Pick<
  StorefrontProduct,
  | "id"
  | "name"
  | "slug"
  | "displayPrice"
  | "price"
  | "currency"
  | "weight"
  | "image"
  | "imageAlt"
  | "stockQuantity"
  | "productType"
>;

export type CartItem = {
  product: CartProduct;
  quantity: number;
};

export type CheckoutCustomer = {
  name: string;
  email: string;
  phone: string;
};

export type ShippingAddress = {
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};
