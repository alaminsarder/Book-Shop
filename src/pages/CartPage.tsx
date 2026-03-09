import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, inc, dec, remove, clear, total, cartCount } = useCart();

  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);

  if (items.length === 0) {
    return (
      <div className="panel">
        <h3 style={{ margin: 0 }}>Cart</h3>
        <p className="note">
          Your cart is empty. Go to <Link to="/shop">Shop</Link> and add some books.
        </p>
      </div>
    );
  }

  return (
    <div className="cartGrid">
      <div className="panel">
        <div className="toolbar">
          <h3 style={{ margin: 0 }}>Cart items</h3>
          <button className="btn" onClick={clear}>
            Clear cart
          </button>
        </div>

        {items.map(({ book, qty }) => (
          <div className="cartItem" key={book.id}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <div>
                <div style={{ fontWeight: 900 }}>{book.title}</div>
                <div className="note" style={{ marginTop: 4 }}>
                  by {book.author} • ৳ {book.price}
                </div>
              </div>
              <div style={{ fontWeight: 900 }}>৳ {book.price * qty}</div>
            </div>

            <div className="qty">
              <button className="smallBtn" onClick={() => dec(book.id)}>-</button>
              <b>{qty}</b>
              <button className="smallBtn" onClick={() => inc(book.id)}>+</button>
              <button className="smallBtn" onClick={() => remove(book.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <aside className="summary">
        <h3 style={{ margin: 0 }}>Order summary</h3>

        <div className="summaryRow">
          <span>Items</span>
          <span>{cartCount}</span>
        </div>
        <div className="summaryRow">
          <span>Delivery</span>
          <span style={{ color: "#BFF7D5" }}>Free</span>
        </div>

        <div className="summaryTotal">
          <span>Total</span>
          <span>৳ {total}</span>
        </div>

        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          <Link className="btn btnPrimary" to="/checkout">
            Proceed to checkout
          </Link>
          <Link className="btn btnGhost" to="/shop">
            Continue shopping
          </Link>
        </div>

        <p className="note">
          By placing the order you agree to our basic terms (demo).
        </p>
      </aside>
    </div>
  );
}