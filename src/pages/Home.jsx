import { Link } from "react-router-dom";
import products from "../data/products";

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <div data-aos="zoom-in" className="hero">
        <div className="heroBox">
          <h1>FM GLOBAL COLLECTION</h1>
          <p>Premium fashion • Accessories • Lifestyle products</p>

          <div className="heroBtns">
            <Link to="/products">
              <button>Shop Now</button>
            </Link>
            <Link to="/about">
              <button className="outline">About Us</button>
            </Link>
          </div>
        </div>
      </div>

      {/* FEATURED */}
      <div className="section">
        <h2 style={{ paddingTop: 20, paddingLeft: 10 }}>
          🔥 Featured Products
        </h2>

        <div className="grid">
          {products.slice(0, 4).map((p) => (
            <div data-aos="fade-up" className="card" key={p.id}>
              <span className="tag">{p.tag}</span>
              <img src={p.image} />
              <h3>{p.name}</h3>
              <p className="price">₦ {p.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WHY US */}
      <div className="why">
        <h2>Why Choose Us?</h2>

        <div className="whyGrid">
          <div data-aos="fade-up">🚚 Fast Delivery</div>
          <div data-aos="fade-up">💯 Quality Products</div>
          <div data-aos="fade-up">💰 Affordable Prices</div>
          <div data-aos="fade-up">📞 Customer Support</div>
        </div>
      </div>
    </div>
  );
}
