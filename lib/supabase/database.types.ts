export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          short_description: string;
          description: string;
          category_id: string | null;
          product_type: Database["public"]["Enums"]["product_type"];
          price: number | null;
          currency: string;
          weight: string | null;
          stock_quantity: number;
          moq: number | null;
          origin: string;
          grade: string | null;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          short_description: string;
          description: string;
          category_id?: string | null;
          product_type?: Database["public"]["Enums"]["product_type"];
          price?: number | null;
          currency?: string;
          weight?: string | null;
          stock_quantity?: number;
          moq?: number | null;
          origin?: string;
          grade?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          short_description?: string;
          description?: string;
          category_id?: string | null;
          product_type?: Database["public"]["Enums"]["product_type"];
          price?: number | null;
          currency?: string;
          weight?: string | null;
          stock_quantity?: number;
          moq?: number | null;
          origin?: string;
          grade?: string | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          }
        ];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          storage_path: string;
          alt_text: string;
          sort_order: number;
          is_primary: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          storage_path: string;
          alt_text: string;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          storage_path?: string;
          alt_text?: string;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      carts: {
        Row: {
          id: string;
          user_id: string | null;
          anonymous_session_id: string | null;
          currency: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          anonymous_session_id?: string | null;
          currency?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          anonymous_session_id?: string | null;
          currency?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      cart_items: {
        Row: {
          id: string;
          cart_id: string;
          product_id: string;
          quantity: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          cart_id: string;
          product_id: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          cart_id?: string;
          product_id?: string;
          quantity?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "cart_items_cart_id_fkey";
            columns: ["cart_id"];
            isOneToOne: false;
            referencedRelation: "carts";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "cart_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          user_id: string | null;
          customer_email: string;
          customer_name: string;
          customer_phone: string | null;
          shipping_address: Json;
          billing_address: Json;
          status: Database["public"]["Enums"]["order_status"];
          currency: string;
          subtotal: number;
          shipping_total: number;
          tax_total: number;
          discount_total: number;
          total: number;
          notes: string | null;
          payment_provider: string | null;
          paid_at: string | null;
          paypal_order_id: string | null;
          paypal_capture_id: string | null;
          paypal_status: string | null;
          payhere_payment_id: string | null;
          payhere_status_code: string | null;
          payhere_status_message: string | null;
          payhere_method: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          user_id?: string | null;
          customer_email: string;
          customer_name: string;
          customer_phone?: string | null;
          shipping_address?: Json;
          billing_address?: Json;
          status?: Database["public"]["Enums"]["order_status"];
          currency?: string;
          subtotal?: number;
          shipping_total?: number;
          tax_total?: number;
          discount_total?: number;
          total?: number;
          notes?: string | null;
          payment_provider?: string | null;
          paid_at?: string | null;
          paypal_order_id?: string | null;
          paypal_capture_id?: string | null;
          paypal_status?: string | null;
          payhere_payment_id?: string | null;
          payhere_status_code?: string | null;
          payhere_status_message?: string | null;
          payhere_method?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          user_id?: string | null;
          customer_email?: string;
          customer_name?: string;
          customer_phone?: string | null;
          shipping_address?: Json;
          billing_address?: Json;
          status?: Database["public"]["Enums"]["order_status"];
          currency?: string;
          subtotal?: number;
          shipping_total?: number;
          tax_total?: number;
          discount_total?: number;
          total?: number;
          notes?: string | null;
          payment_provider?: string | null;
          paid_at?: string | null;
          paypal_order_id?: string | null;
          paypal_capture_id?: string | null;
          paypal_status?: string | null;
          payhere_payment_id?: string | null;
          payhere_status_code?: string | null;
          payhere_status_message?: string | null;
          payhere_method?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string | null;
          product_name: string;
          product_slug: string;
          quantity: number;
          unit_price: number;
          currency: string;
          line_total: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_id?: string | null;
          product_name: string;
          product_slug: string;
          quantity: number;
          unit_price: number;
          currency?: string;
          line_total: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          product_id?: string | null;
          product_name?: string;
          product_slug?: string;
          quantity?: number;
          unit_price?: number;
          currency?: string;
          line_total?: number;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      bulk_inquiries: {
        Row: {
          id: string;
          buyer_name: string;
          company_name: string | null;
          email: string;
          phone: string | null;
          country: string | null;
          product_interest: string;
          quantity: string | null;
          packaging_requirement: string | null;
          delivery_requirement: string | null;
          message: string | null;
          internal_notes: string | null;
          status: Database["public"]["Enums"]["bulk_inquiry_status"];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          buyer_name: string;
          company_name?: string | null;
          email: string;
          phone?: string | null;
          country?: string | null;
          product_interest: string;
          quantity?: string | null;
          packaging_requirement?: string | null;
          delivery_requirement?: string | null;
          message?: string | null;
          internal_notes?: string | null;
          status?: Database["public"]["Enums"]["bulk_inquiry_status"];
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          buyer_name?: string;
          company_name?: string | null;
          email?: string;
          phone?: string | null;
          country?: string | null;
          product_interest?: string;
          quantity?: string | null;
          packaging_requirement?: string | null;
          delivery_requirement?: string | null;
          message?: string | null;
          internal_notes?: string | null;
          status?: Database["public"]["Enums"]["bulk_inquiry_status"];
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          excerpt: string;
          content: string;
          author_name: string;
          cover_image_path: string | null;
          cover_image_alt: string | null;
          category: string | null;
          seo_title: string | null;
          seo_description: string | null;
          focus_keyword: string | null;
          og_title: string | null;
          og_description: string | null;
          og_image: string | null;
          canonical_url: string | null;
          faq_items: Json;
          related_product_slugs: string[];
          reading_time: string | null;
          status: string;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          excerpt: string;
          content: string;
          author_name?: string;
          cover_image_path?: string | null;
          cover_image_alt?: string | null;
          category?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          focus_keyword?: string | null;
          og_title?: string | null;
          og_description?: string | null;
          og_image?: string | null;
          canonical_url?: string | null;
          faq_items?: Json;
          related_product_slugs?: string[];
          reading_time?: string | null;
          status?: string;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          excerpt?: string;
          content?: string;
          author_name?: string;
          cover_image_path?: string | null;
          cover_image_alt?: string | null;
          category?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          focus_keyword?: string | null;
          og_title?: string | null;
          og_description?: string | null;
          og_image?: string | null;
          canonical_url?: string | null;
          faq_items?: Json;
          related_product_slugs?: string[];
          reading_time?: string | null;
          status?: string;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string;
          customer_name: string;
          customer_title: string | null;
          company_name: string | null;
          quote: string;
          rating: number | null;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          customer_title?: string | null;
          company_name?: string | null;
          quote: string;
          rating?: number | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          customer_title?: string | null;
          company_name?: string | null;
          quote?: string;
          rating?: number | null;
          is_featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      website_settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          description: string | null;
          is_public: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value?: Json;
          description?: string | null;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: Json;
          description?: string | null;
          is_public?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      bulk_inquiry_status:
        | "new"
        | "contacted"
        | "negotiating"
        | "reviewing"
        | "quoted"
        | "sample_sent"
        | "won"
        | "lost"
        | "archived";
      order_status:
        | "pending"
        | "paid"
        | "processing"
        | "shipped"
        | "completed"
        | "cancelled"
        | "refunded";
      product_type: "retail" | "bulk" | "both";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (Database["public"]["Tables"] & Database["public"]["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (Database["public"]["Tables"] &
        Database["public"]["Views"])
    ? (Database["public"]["Tables"] &
        Database["public"]["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<TableName extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][TableName]["Insert"];

export type TablesUpdate<TableName extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][TableName]["Update"];

export type Enums<EnumName extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][EnumName];
