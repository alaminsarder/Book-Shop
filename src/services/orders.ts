import { addDoc, collection, getDocs, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import type { CartItem } from "../context/CartContext";

export type OrderDoc = {
  id: string;
  createdAt?: any;
  total: number;
  userEmail?: string;
  customer: { name: string; phone: string; address: string };
  items: CartItem[];
};

export async function createOrder(order: Omit<OrderDoc, "id" | "createdAt">) {
  await addDoc(collection(db, "orders"), { ...order, createdAt: serverTimestamp() });
}

export async function fetchOrders(): Promise<OrderDoc[]> {
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<OrderDoc, "id">) }));
}