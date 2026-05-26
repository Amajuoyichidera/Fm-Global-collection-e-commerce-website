export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* BRAND */}
        <div style={styles.brand}>
          <div style={styles.logoCircle}>FM</div>
          <h2 style={styles.title}>FM GLOBAL COLLECTION</h2>
          <p style={styles.text}>
            Premium fashion, accessories & lifestyle products built for modern
            style.
          </p>
        </div>

        {/* LINKS */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Quick Links</h3>
          <a style={styles.link} href="/">
            Home
          </a>
          <a style={styles.link} href="/products">
            Products
          </a>
          <a style={styles.link} href="/about">
            About
          </a>
          <a style={styles.link} href="/cart">
            Cart
          </a>
        </div>

        {/* CONTACT */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Contact</h3>
          <p style={styles.text}>
            📧 Email: <br />
            amajuoyichideradavid@gmail.com <br />
            chineduabadom853@gmail.com
          </p>

          <p style={styles.text}>
            📞 Phone: <br />
            08129405826 <br />
            08108837261
          </p>

          <p style={styles.text}>📍 Location: Nigeria</p>
        </div>

        {/* DEVELOPER */}
        <div style={styles.section}>
          <h3 style={styles.heading}>Developer</h3>
          <p style={styles.text}>Built by Chidera David Amajuoyi</p>
          <p style={styles.text}>📧 amajuoyichideradavid@gmail.com</p>
          <p style={styles.text}>📞 08129405826</p>
        </div>
      </div>

      {/* BOTTOM */}
      <div style={styles.bottom}>
        <p>
          © {new Date().getFullYear()} FM GLOBAL COLLECTION. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "50px",
    background: "#0f172a",
    color: "#e2e8f0",
    paddingTop: "40px",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "30px",
    padding: "0 30px",
  },

  brand: {
    maxWidth: "300px",
  },

  logoCircle: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#1e40af",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "white",
  },

  title: {
    margin: "0 0 10px",
    fontSize: "18px",
  },

  section: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  heading: {
    marginBottom: "10px",
    color: "white",
  },

  text: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#cbd5e1",
  },

  link: {
    textDecoration: "none",
    color: "#94a3b8",
    fontSize: "14px",
  },

  bottom: {
    marginTop: "30px",
    padding: "15px",
    borderTop: "1px solid #1e293b",
    textAlign: "center",
    fontSize: "13px",
    color: "#94a3b8",
  },
};
