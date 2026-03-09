import type { Book } from "./books";
import { books as seedBooks } from "./books";

export type StockBook = Book & { inStock: boolean };

const LS_BOOKS = "bookshop_books_v1";

export function getBooks(): StockBook[] {
  try {
    const raw = localStorage.getItem(LS_BOOKS);
    if (!raw) {
      const seeded: StockBook[] = seedBooks.map((b) => ({ ...b, inStock: true }));
      localStorage.setItem(LS_BOOKS, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw) as StockBook[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBooks(list: StockBook[]) {
  localStorage.setItem(LS_BOOKS, JSON.stringify(list));
}

export function addBook(book: Omit<StockBook, "id">) {
  const list = getBooks();
  const newBook: StockBook = { ...book, id: String(Date.now()) };
  list.unshift(newBook);
  saveBooks(list);
  return newBook;
}

export function toggleStock(bookId: string) {
  const list = getBooks();
  const updated = list.map((b) => (b.id === bookId ? { ...b, inStock: !b.inStock } : b));
  saveBooks(updated);
  return updated;
}