import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import type { Book } from "../data/books";

export type CartItem = { book: Book; qty: number };

type CartContextType = {
  items: CartItem[];
  add: (book: Book) => void;
  inc: (bookId: string) => void;
  dec: (bookId: string) => void;
  remove: (bookId: string) => void;
  clear: () => void;
  cartCount: number;
  total: number;
};

const CartContext = createContext<CartContextType | null>(null);
const LS_KEY = "bookshop_cart_v1";

function safeLoad(): CartItem[] {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => safeLoad());

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  }, [items]);

  function add(book: Book) {
    setItems((prev) => {
      const found = prev.find((x) => x.book.id === book.id);
      if (found) {
        toast.success("Added one more");
        return prev.map((x) => (x.book.id === book.id ? { ...x, qty: x.qty + 1 } : x));
      }
      toast.success("Added to cart");
      return [...prev, { book, qty: 1 }];
    });
  }

  function inc(bookId: string) {
    setItems((prev) => prev.map((x) => (x.book.id === bookId ? { ...x, qty: x.qty + 1 } : x)));
  }

  function dec(bookId: string) {
    setItems((prev) =>
      prev
        .map((x) => (x.book.id === bookId ? { ...x, qty: Math.max(0, x.qty - 1) } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function remove(bookId: string) {
    setItems((prev) => prev.filter((x) => x.book.id !== bookId));
    toast("Removed");
  }

  function clear() {
    setItems([]);
    toast("Cart cleared");
  }

  const cartCount = useMemo(() => items.reduce((s, it) => s + it.qty, 0), [items]);
  const total = useMemo(() => items.reduce((s, it) => s + it.book.price * it.qty, 0), [items]);

  const value: CartContextType = { items, add, inc, dec, remove, clear, cartCount, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}