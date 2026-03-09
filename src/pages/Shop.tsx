import { useEffect, useMemo, useState } from "react";
import BookCard from "../components/BookCard";
import { useCart } from "../context/CartContext";
import { getBooks, type StockBook } from "../data/booksStore";

function SkeletonGrid() {
  return (
    <div className="books">
      {Array.from({ length: 9 }).map((_, i) => (
        <div className="card skeleton" key={i}>
          <div className="skLine w60" />
          <div className="skLine w40" />
          <div className="skRow">
            <div className="skLine w30" />
            <div className="skBtn" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Shop() {
  const [query, setQuery] = useState("");
  const { add } = useCart();

  const [list, setList] = useState<StockBook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // load from localStorage store
    setList(getBooks());

    // skeleton feel
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );
  }, [query, list]);

  return (
    <div className="panel">
      <div className="toolbar">
        <h3 style={{ margin: 0 }}>Browse Books</h3>
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title, author, category…"
        />
      </div>

      {loading ? (
        <SkeletonGrid />
      ) : (
        <div className="books">
          {filtered.map((b) => (
            <BookCard
              key={b.id}
              book={b}
              disabled={!b.inStock}
              onAdd={() => add(b)}
            />
          ))}
        </div>
      )}

      <p className="note">Stock Out item add করা যাবে না।</p>
    </div>
  );
}