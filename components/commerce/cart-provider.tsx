"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import {
  getAuthenticatedCartAction,
  mergeAuthenticatedCartAction,
  replaceAuthenticatedCartAction
} from "@/app/cart/actions";
import type { CartItem, CartProduct } from "@/lib/commerce/types";
import { createClient } from "@/lib/supabase/client";

const CART_STORAGE_KEY = "ceynnamon-cart";

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  isAuthenticated: boolean;
  isSyncing: boolean;
  itemCount: number;
  subtotal: number;
  currency: string;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: CartProduct, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readStoredCart() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const hasHydratedUserCart = useRef(false);
  const isLoadingUserCart = useRef(false);

  useEffect(() => {
    let isMounted = true;
    const supabase = createClient();

    async function loadUserCart() {
      if (isLoadingUserCart.current) {
        return;
      }

      isLoadingUserCart.current = true;
      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (!isMounted) {
        isLoadingUserCart.current = false;
        return;
      }

      if (!user) {
        setIsAuthenticated(false);
        hasHydratedUserCart.current = false;
        isLoadingUserCart.current = false;
        return;
      }

      setIsAuthenticated(true);
      setIsSyncing(true);

      try {
        const localItems = readStoredCart();
        const result = localItems.length
          ? await mergeAuthenticatedCartAction(localItems)
          : await getAuthenticatedCartAction();

        if (isMounted && result.authenticated) {
          setItems(result.items);
          window.localStorage.removeItem(CART_STORAGE_KEY);
          hasHydratedUserCart.current = true;
        }
      } finally {
        isLoadingUserCart.current = false;
        if (isMounted) {
          setIsSyncing(false);
        }
      }
    }

    void loadUserCart();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void loadUserCart();
        return;
      }

      setIsAuthenticated(false);
      hasHydratedUserCart.current = false;
      setItems(readStoredCart());
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      window.localStorage.removeItem(CART_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [isAuthenticated, items]);

  useEffect(() => {
    if (!isAuthenticated || !hasHydratedUserCart.current) {
      return;
    }

    setIsSyncing(true);
    const syncTimer = window.setTimeout(() => {
      replaceAuthenticatedCartAction(items).finally(() => setIsSyncing(false));
    }, 250);

    return () => {
      window.clearTimeout(syncTimer);
    };
  }, [isAuthenticated, items]);

  const addItem = useCallback((product: CartProduct, quantity = 1) => {
    if (product.price === null || product.productType === "bulk") {
      return;
    }

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product.slug === product.slug);

      if (!existingItem) {
        return [...currentItems, { product, quantity }];
      }

      return currentItems.map((item) =>
        item.product.slug === product.slug
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    });
    setIsOpen(true);
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    setItems((currentItems) => {
      if (quantity < 1) {
        return currentItems.filter((item) => item.product.slug !== slug);
      }

      return currentItems.map((item) =>
        item.product.slug === slug ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.product.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    }
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce(
      (total, item) => total + (item.product.price ?? 0) * item.quantity,
      0
    );

    return {
      items,
      isOpen,
      isAuthenticated,
      isSyncing,
      itemCount,
      subtotal,
      currency: items[0]?.product.currency ?? "USD",
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart
    };
  }, [
    addItem,
    clearCart,
    isAuthenticated,
    isOpen,
    isSyncing,
    items,
    removeItem,
    updateQuantity
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

export function formatCartMoney(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2
  }).format(amount);
}
