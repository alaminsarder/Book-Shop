import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { adminLogin, ADMIN_EMAIL, ADMIN_PASS } from "../admin/adminAuth";

export default function AdminLogin() {
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [pass, setPass] = useState(ADMIN_PASS);
  const nav = useNavigate();

  function submit(e: React.FormEvent) {
    e.preventDefault();

    const ok = adminLogin(email.trim(), pass);
    if (!ok) return toast.error("Wrong admin email/password");

    toast.success("Welcome Admin");
    nav("/admin", { replace: true }); // IMPORTANT
  }

  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>Admin Login</h3>
      <p className="note">Demo: {ADMIN_EMAIL} / {ADMIN_PASS}</p>

      <form onSubmit={submit} style={{ display: "grid", gap: 10, maxWidth: 420 }}>
        <input
          className="input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Admin email"
        />
        <input
          className="input"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          type="password"
        />
        <button className="btn btnPrimary">Login</button>
      </form>
    </div>
  );
}