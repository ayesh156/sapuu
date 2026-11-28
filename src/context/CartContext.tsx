import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CartItem, Product } from '../types/jewellery';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    quantity?: number,
    selectedSize?: string,
    engravingNote?: string
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  giftWrapping: boolean;
  setGiftWrapping: (enabled: boolean) => void;
  giftMessage: string;
  setGiftMessage: (message: string) => void;
  itemCount: number;
  subtotalLkr: number;
  shippingFeeLkr: number;
  freeShippingThresholdLkr: number;
  totalLkr: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'sapuu_cart_v1';
const GIFT_STORAGE_KEY = 'sapuu_cart_gift_v1';
const FREE_SHIPPING_THRESHOLD_LKR = 150000;
const STANDARD_SHIPPING_LKR = 2500;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [giftState, setGiftState] = useState<{
    giftWrapping: boolean;
    giftMessage: string;
  }>(() => {
    try {
      const saved = localStorage.getItem(GIFT_STORAGE_KEY);
      return saved
        ? (JSON.parse(saved) as { giftWrapping: boolean; giftMessage: string })
        : { giftWrapping: true, giftMessage: '' };
    } catch {
      return { giftWrapping: true, giftMessage: '' };
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem(GIFT_STORAGE_KEY, JSON.stringify(giftState));
    } catch {
      // Ignore storage errors
    }
  }, [giftState]);

  const addItem = (
    product: Product,
    quantity = 1,
    selectedSize?: string,
    engravingNote?: string
  ) => {
    const size = selectedSize || product.defaultSize;
    const cleanNote = engravingNote?.trim() || undefined;
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.selectedSize === size &&
          item.engravingNote === cleanNote
      );

      if (existingIdx > -1) {
        const next = [...prev];
        const target = next[existingIdx];
        const maxQty = Math.max(1, product.stockCount);
        next[existingIdx] = {
          ...target,
          quantity: Math.min(maxQty, target.quantity + quantity),
        };
        return next;
      }

      const newItem: CartItem = {
        id: `${product.id}-${size}-${Date.now()}`,
        productId: product.id,
        product,
        quantity: Math.min(Math.max(1, product.stockCount), quantity),
        selectedSize: size,
        engravingNote: cleanNote,
      };
      return [...prev, newItem];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const maxQty = Math.max(1, item.product.stockCount);
        return { ...item, quantity: Math.min(maxQty, quantity) };
      })
    );
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
    setGiftState({ giftWrapping: true, giftMessage: '' });
  };

  const setGiftWrapping = (giftWrapping: boolean) =>
    setGiftState((prev) => ({ ...prev, giftWrapping }));

  const setGiftMessage = (giftMessage: string) =>
    setGiftState((prev) => ({ ...prev, giftMessage }));

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotalLkr = items.reduce(
      (sum, item) => sum + item.product.priceLkr * item.quantity,
      0
    );
    const shippingFeeLkr =
      subtotalLkr === 0 || subtotalLkr >= FREE_SHIPPING_THRESHOLD_LKR
        ? 0
        : STANDARD_SHIPPING_LKR;
    return {
      itemCount,
      subtotalLkr,
      shippingFeeLkr,
      totalLkr: subtotalLkr + shippingFeeLkr,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        giftWrapping: giftState.giftWrapping,
        setGiftWrapping,
        giftMessage: giftState.giftMessage,
        setGiftMessage,
        itemCount: totals.itemCount,
        subtotalLkr: totals.subtotalLkr,
        shippingFeeLkr: totals.shippingFeeLkr,
        freeShippingThresholdLkr: FREE_SHIPPING_THRESHOLD_LKR,
        totalLkr: totals.totalLkr,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
