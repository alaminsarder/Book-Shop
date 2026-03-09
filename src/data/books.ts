export type Book = {
  id: string;
  title: string;
  author: string;
  category: "Fiction" | "Programming" | "Business" | "Science";
  price: number;
};

export const books: Book[] = [
  { id: "b1", title: "Clean Code", author: "Robert C. Martin", category: "Programming", price: 1200 },
  { id: "b2", title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Programming", price: 1350 },
  { id: "b3", title: "Atomic Habits", author: "James Clear", category: "Business", price: 950 },
  { id: "b4", title: "Deep Work", author: "Cal Newport", category: "Business", price: 900 },
  { id: "b5", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", price: 1100 },
  { id: "b6", title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: 700 },
];