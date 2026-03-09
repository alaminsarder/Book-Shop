import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { createOrder } from "../data/orders";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const disabled = items.length === 0;

  function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;

    createOrder({
      customer: { name, phone, address },
      items,
      total,
    });

    toast.success("Order placed!");
    clear();
    navigate("/");
  }

  return (
    <div className="panel">
      <div className="toolbar">
        <h3 style={{ margin: 0 }}>Checkout</h3>
        <div className="kpis">
          <span>Payable</span> <b>৳ {total}</b>
        </div>
      </div>

      {disabled ? (
        <p className="note">Your cart is empty. Add books from Shop first.</p>
      ) : (
        <p className="note">Fill the form and place order (demo).</p>
      )}

      <form onSubmit={placeOrder} style={{ display: "grid", gap: 10, marginTop: 12 }}>
        <input
          className="input"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={disabled}
        />
        <input
          className="input"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          disabled={disabled}
        />
        <textarea
          className="input"
          placeholder="Delivery address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          disabled={disabled}
          rows={4}
          style={{ resize: "vertical" }}
        />

        <button className="btn btnPrimary" disabled={disabled}>
          Place Order
        </button>
      </form>
    </div>
  );
}