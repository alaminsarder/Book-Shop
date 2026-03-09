import type { StockBook } from "../data/booksStore";

type Props = {
  book: StockBook;
  onAdd: (book: StockBook) => void;
  disabled?: boolean;
};

export default function BookCard({ book, onAdd, disabled }: Props) {
  return (
    <div className="card" style={{ opacity: disabled ? 0.7 : 1 }}>
      <div className="cardTop">
        <div className="meta">
          <h4>{book.title}</h4>
          <p>by {book.author}</p>
          {!book.inStock && <p className="note" style={{ color: "#fca5a5" }}>Stock Out</p>}
        </div>
        <span className="badge">{book.category}</span>
      </div>

      <div className="priceRow">
        <div className="price">৳ {book.price}</div>
        <button className="btnAdd" onClick={() => onAdd(book)} disabled={disabled}>
          {disabled ? "Out of stock" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}