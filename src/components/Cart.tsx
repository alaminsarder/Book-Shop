import type { Book } from "../data/books";

export type CartItem = { book: Book; qty: number };

type Props = {
  items: CartItem[];
  onInc: (bookId: string) => void;
  onDec: (bookId: string) => void;
  onRemove: (bookId: string) => void;
  onClear: () => void;
};

export default function Cart({ items, onInc, onDec, onRemove, onClear }: Props) {
  const total = items.reduce((sum, it) => sum + it.book.price * it.qty, 0);

  return (
    <div className="panel">
      <h2 style={{ marginTop: 0 }}>Cart</h2>

      {items.length === 0 ? (
        <p className="note">Cart empty. Add some books.</p>
      ) : (
        <>
          {items.map(({ book, qty }) => (
            <div className="cartItem" key={book.id}>
              <div>
                <div style={{ fontWeight: 600 }}>{book.title}</div>
                <div className="note">
                  ৳ {book.price} × {qty} = ৳ {book.price * qty}
                </div>

                <div className="qty" style={{ marginTop: 8 }}>
                  <button className="smallBtn" onClick={() => onDec(book.id)}>-</button>
                  <span>{qty}</span>
                  <button className="smallBtn" onClick={() => onInc(book.id)}>+</button>
                  <button className="smallBtn" onClick={() => onRemove(book.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}

          <div className="totalRow">
            <span>Total</span>
            <span>৳ {total}</span>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <button className="btnLight" onClick={onClear}>Clear</button>
            <button
              className="btn"
              onClick={() => alert("Order placed (demo)!")}
              disabled={items.length === 0}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}