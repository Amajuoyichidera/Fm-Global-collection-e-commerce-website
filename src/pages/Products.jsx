import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div style={styles.page}>
      {/* HERO SECTION */}
      <div data-aos="zoom-in" style={styles.hero}>
        <h1 style={styles.title}>Our Products</h1>

        <p style={styles.subtitle}>
          Below are some of our available products, but not limited to this. We
          have more premium fashion items, sneakers, jerseys, jeans, and
          lifestyle products in store.
        </p>

        <p style={styles.note}>
          Don’t see what you want? Contact us — we likely have it or can source
          it for you.
        </p>

        <a
          href="https://wa.me/+2348108837261"
          target="_blank"
          rel="noreferrer"
          style={styles.cta}
        >
          💬 Contact Us on WhatsApp
        </a>
      </div>

      {/* PRODUCTS GRID */}
      <div style={styles.grid}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* BOTTOM INFO SECTION */}
      <div data-aos="zoom-in" style={styles.bottom}>
        <h2>🔥 More Products Coming Soon</h2>
        <p>
          We are constantly updating our collection with new arrivals. Stay
          tuned for exclusive drops and limited editions.
        </p>

        <p style={styles.smallText}>
          FM GLOBAL COLLECTION — Premium fashion made simple.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "20px",
    background: "#f5f7fb",
    minHeight: "100vh",
  },

  hero: {
    background: "linear-gradient(135deg, #1e40af, #3b82f6)",
    color: "white",
    padding: "30px",
    borderRadius: "16px",
    marginBottom: "25px",
    textAlign: "center",
  },

  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "16px",
    opacity: 0.9,
    maxWidth: "700px",
    margin: "0 auto 10px",
  },

  note: {
    marginTop: "10px",
    fontWeight: "bold",
  },

  cta: {
    display: "inline-block",
    marginTop: "15px",
    padding: "12px 18px",
    background: "white",
    color: "#1e40af",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },

  bottom: {
    marginTop: "40px",
    background: "white",
    padding: "25px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  },

  smallText: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#64748b",
  },
};
