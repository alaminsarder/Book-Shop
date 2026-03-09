import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { addBook, getBooks, toggleStock, type StockBook } from "../data/booksStore";

export default function AdminBooks() {
  const [list, setList] = useState<StockBook[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState<StockBook["category"]>("Fiction");
  const [price, setPrice] = useState<number>(500);

  function refresh() {
    setList(getBooks());
  }

  useEffect(() => refresh(), []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !price) return;

    addBook({ title: title.trim(), author: author.trim(), category, price: Number(price), inStock: true });
    toast.success("Book added");
    setTitle(""); setAuthor(""); setPrice(500);
    refresh();
  }

  return (
    <div className="panel">
      <div className="toolbar">
        <h3 style={{ margin: 0 }}>Admin • Books</h3>
        <Link className="btn btnGhost" to="/admin">Back to Orders</Link>
      </div>

      <form onSubmit={submit} style={{ display: "grid", gap: 10, gridTemplateColumns: "1fr 1fr", marginBottom: 14 }}>
        <input className="input" placeholder="Book title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="input" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value as any)}>
          <option>Fiction</option>
          <option>Programming</option>
          <option>Business</option>
          <option>Science</option>
        </select>
        <input className="input" type="number" placeholder="Price" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        <button className="btn btnPrimary" style={{ gridColumn: "1 / -1" }}>Add Book</button>
      </form>

      <div className="books">
        {list.map((b) => (
          <div className="card" key={b.id}>
            <div className="cardTop">
              <div className="meta">
                <h4>{b.title}</h4>
                <p>{b.author}</p>
              </div>
              <span className="badge">{b.category}</span>
            </div>

            <div className="priceRow">
              <div className="price">৳ {b.price}</div>
              <button
                className="btn"
                onClick={() => {
                  toggleStock(b.id);
                  refresh();
                  toast.success("Stock updated");
                }}
              >
                {b.inStock ? "Mark Stock Out" : "Mark In Stock"}
              </button>
            </div>

            {!b.inStock && <div className="note" style={{ color: "#fca5a5" }}>Stock Out</div>}
          </div>
        ))}
      </div>
    </div>
  );
}