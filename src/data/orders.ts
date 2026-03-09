import type { CartItem } from "../context/CartContext";

export type Order = {
  id: string;
  createdAt: number;
  customer: { name: string; phone: string; address: string };
  items: CartItem[];
  total: number;
};

const LS_ORDERS = "bookshop_orders_v1";

export function getOrders(): Order[] {
  try {
    const raw = localStorage.getItem(LS_ORDERS);
    const parsed = raw ? (JSON.parse(raw) as Order[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]) {
  localStorage.setItem(LS_ORDERS, JSON.stringify(orders));
}

export function createOrder(order: Omit<Order, "id" | "createdAt">) {
  const orders = getOrders();
  const newOrder: Order = {
    ...order,
    id: String(Date.now()),
    createdAt: Date.now(),
  };
  orders.unshift(newOrder);
  saveOrders(orders);
  return newOrder;
}