import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { adminLogout } from "../admin/adminAuth";
import { getOrders, type Order } from "../data/orders";

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);

  function refresh() {
    setOrders(getOrders());
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="panel">
      <div className="toolbar">
        <h3 style={{ margin: 0 }}>Admin • Orders</h3>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link className="btn btnGhost" to="/admin/books">Manage Books</Link>
          <button className="btn" onClick={() => { refresh(); toast("Refreshed"); }}>Refresh</button>
          <button
            className="btn"
            onClick={() => {
              adminLogout();
              toast("Logged out");
              location.href = "/";
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {orders.length === 0 ? (
        <p className="note">No orders yet.</p>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          {orders.map((o) => (
            <div key={o.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 900 }}>Order #{o.id}</div>
                  <div className="note">{new Date(o.createdAt).toLocaleString()}</div>
                  <div className="note">{o.customer.name} • {o.customer.phone}</div>
                  <div className="note">{o.customer.address}</div>
                </div>
                <div style={{ fontWeight: 900 }}>৳ {o.total}</div>
              </div>

              <div className="note" style={{ marginTop: 10 }}>
                Items: {o.items.map((it) => `${it.book.title} × ${it.qty}`).join(", ")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}