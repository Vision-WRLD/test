import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { CartItem, Product } from '../data/products';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, colour: string, size: string, qty?: number) => void;
  removeItem: (productId: number, colour: string, size: string) => void;
  updateQty: (productId: number, colour: string, size: string, qty: number) => void;
  clearCart: () => void;
  total: number;
  count: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((product: Product, colour: string, size: string, qty = 1) => {
    setItems(prev => {
      const existing = prev.find(
        i => i.product.id === product.id && i.selectedColour === colour && i.selectedSize === size
      );
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id && i.selectedColour === colour && i.selectedSize === size
            ? { ...i, quantity: i.quantity + qty }
            : i
        );
      }
      return [...prev, { product, quantity: qty, selectedColour: colour, selectedSize: size }];
    });
  }, []);

  const removeItem = useCallback((productId: number, colour: string, size: string) => {
    setItems(prev =>
      prev.filter(i => !(i.product.id === productId && i.selectedColour === colour && i.selectedSize === size))
    );
  }, []);

  const updateQty = useCallback((productId: number, colour: string, size: string, qty: number) => {
    if (qty <= 0) {
      removeItem(productId, colour, size);
      return;
    }
    setItems(prev =>
      prev.map(i =>
        i.product.id === productId && i.selectedColour === colour && i.selectedSize === size
          ? { ...i, quantity: qty }
          : i
      )
    );
  }, [removeItem]);

  const clearCart = useCallback(() => setItems([]), []);

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
