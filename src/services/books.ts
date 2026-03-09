import { addDoc, collection, getDocs, updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export type Category = "Fiction" | "Programming" | "Business" | "Science";

export type BookDoc = {
  id: string;
  title: string;
  author: string;
  category: Category;
  price: number;
  inStock: boolean;
};

export async function fetchBooks(): Promise<BookDoc[]> {
  const snap = await getDocs(collection(db, "books"));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BookDoc, "id">) }));
}

export async function addBook(book: Omit<BookDoc, "id">) {
  await addDoc(collection(db, "books"), { ...book, createdAt: serverTimestamp() });
}

export async function setStock(bookId: string, inStock: boolean) {
  await updateDoc(doc(db, "books", bookId), { inStock });
}