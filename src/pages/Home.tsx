import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  useEffect(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);

  return (
    <section className="homeHero homeHeroWithBg">
      <div className="homeLeft">
        <div className="homeBadge">The Book Design</div>

        <h2 className="homeTitle">
          Book Website
          <br />
          Design for your
          <br />
          formal design
        </h2>

        <p className="homeSub">
          Discover curated books across Programming, Business, Science & Fiction. Search instantly, add to cart, and
          checkout smoothly.
        </p>

        <div className="homeActions">
          <Link className="btn btnPrimary" to="/shop">
            Shop Now
          </Link>
          <Link className="btn btnGhost" to="/cart">
            View Cart
          </Link>
        </div>

        <div className="homeFeatures">
          <div className="homeFeatureCard">
            <b>Curated Collection</b>
            <span>Handpicked categories & clean browsing.</span>
          </div>
          <div className="homeFeatureCard">
            <b>Fast Checkout</b>
            <span>Minimal steps with clear summary.</span>
          </div>
          <div className="homeFeatureCard">
            <b>Admin Panel</b>
            <span>Add books, stock out & view orders.</span>
          </div>
        </div>
      </div>

      <div className="homeRight">
        <div className="homeRightCard">
          <b>Start exploring</b>
          <span>Go to Shop, add items and checkout.</span>

          <div className="homeMiniActions">
            <Link className="btn btnPrimary" to="/shop">
              Browse
            </Link>
            <Link className="btn btnGhost" to="/admin/login">
              Admin
            </Link>
          </div>

          <p className="note" style={{ marginTop: 10 }}>
            Background image: i.ibb.co link (may depend on network).
          </p>
        </div>
      </div>
    </section>
  );
}