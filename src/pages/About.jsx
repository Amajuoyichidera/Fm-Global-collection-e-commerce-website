export default function About() {
  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f5f7fb",
      padding: "40px 20px",
      marginBottom: "-80px"
    },

    hero: {
      background: "linear-gradient(135deg,#1e40af,#3b82f6)",
      color: "white",
      borderRadius: "20px",
      padding: "50px 25px",
      textAlign: "center",
      marginBottom: "40px",
    },

    title: {
      fontSize: "42px",
      marginBottom: "15px",
      fontWeight: "bold",
    },

    subtitle: {
      fontSize: "18px",
      opacity: "0.9",
      maxWidth: "700px",
      margin: "auto",
      lineHeight: "1.7",
    },

    section: {
      marginBottom: "40px",
    },

    sectionTitle: {
      marginBottom: "20px",
      fontSize: "28px",
      color: "#1e293b",
    },

    cardGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
      gap: "20px",
    },

    card: {
      background: "white",
      padding: "25px",
      borderRadius: "18px",
      boxShadow: "0 5px 20px rgba(0,0,0,.08)",
      transition: ".3s",
    },

    icon: {
      fontSize: "30px",
      marginBottom: "10px",
    },

    text: {
      color: "#64748b",
      lineHeight: "1.8",
    },
  };

  return (
    <div style={styles.container}>
      {/* Hero */}

      <div data-aos="zoom-in" style={styles.hero}>
        <h1 style={styles.title}>About FM GLOBAL COLLECTION</h1>

        <p style={styles.subtitle}>
          FM GLOBAL COLLECTION is a modern online store dedicated to bringing
          quality fashion, accessories and lifestyle products to customers with
          style, affordability and convenience.
        </p>
      </div>

      {/* Mission */}

      <div data-aos="zoom-in" style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Mission</h2>

        <p style={styles.text}>
          Our mission is to create a shopping experience where customers can
          discover premium products at affordable prices while enjoying
          excellent customer service and convenience.
        </p>
      </div>

      {/* Why choose us */}

      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Shop With Us?</h2>

        <div style={styles.cardGrid}>
          <div data-aos="fade-up" style={styles.card}>
            <div style={styles.icon}>🚚</div>
            <h3>Fast Delivery</h3>
            <p style={styles.text}>
              We aim to make your products reach you quickly and safely.
            </p>
          </div>

          <div data-aos="fade-up" style={styles.card}>
            <div style={styles.icon}>💯</div>
            <h3>Quality Products</h3>
            <p style={styles.text}>
              Every product is selected with quality and customer satisfaction
              in mind.
            </p>
          </div>

          <div data-aos="fade-up" style={styles.card}>
            <div style={styles.icon}>💰</div>
            <h3>Affordable Pricing</h3>
            <p style={styles.text}>
              Great products do not have to cost too much.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}

      <div data-aos="zoom-in" style={styles.section}>
        <h2 style={styles.sectionTitle}>Our Values</h2>

        <p style={styles.text}>
          At FM GLOBAL COLLECTION we believe in integrity, trust, customer
          satisfaction, innovation and consistency. We focus on building
          long-term relationships with our customers and providing a memorable
          shopping experience.
        </p>
      </div>
    </div>
  );
}
