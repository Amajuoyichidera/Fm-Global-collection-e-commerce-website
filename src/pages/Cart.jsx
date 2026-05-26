import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../features/cart/cartSlice";
import { useState, useEffect } from "react";

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = () => {
    if (!email || !phone) return;

    let orderDetails = items
      .map(
        (i) => `
🛍 NAME: ${i.name}
🖼 IMAGE: ${i.image}
💰 PRICE: ₦${i.price.toLocaleString()}
🔢 QTY: ${i.quantity}
━━━━━━━━━━━━━━━
`
      )
      .join("\n");

    const message = `
🛒 NEW ORDER - FM GLOBAL COLLECTION

👤 CUSTOMER DETAILS
Email: ${email}
Phone: ${phone}

━━━━━━━━━━━━━━━
🛍 PRODUCTS ORDERED
━━━━━━━━━━━━━━━
${orderDetails}
━━━━━━━━━━━━━━━

💵 TOTAL: ₦${total.toLocaleString()}

⚡ Please confirm ASAP.
`;

    const numbers = ["2348108837261", "2348129405826"];

    // open first number immediately
    window.open(
      `https://wa.me/${numbers[0]}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🛒 Your Cart</h1>

      {items.length === 0 && (
        <div data-aos="zoom-in" style={styles.emptyBox}>
          <h2>Your cart is empty</h2>
          <p>Add products to continue shopping</p>
        </div>
      )}

      {items.map((item) => (
        <div data-aos="fade-up" style={styles.card} key={item.id}>
          <img src={item.image} alt={item.name} style={styles.image} />

          <div style={styles.content}>
            <h3>{item.name}</h3>

            <p style={styles.price}>₦{item.price.toLocaleString()}</p>

            <div style={styles.qtyContainer}>
              <button
                style={styles.qtyBtn}
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                −
              </button>

              <span style={styles.qtyText}>{item.quantity}</span>

              <button
                style={styles.qtyBtn}
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </button>
            </div>

            <button
              style={styles.removeBtn}
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove Item
            </button>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <div data-aos="fade-up" style={styles.checkoutCard}>
          <h2>Order Summary</h2>

          <div style={styles.totalBox}>
            <span>Total:</span>
            <span>₦{total.toLocaleString()}</span>
          </div>

          <p style={styles.note}>
            Please enter your active email address and phone number below. Both
            are required before checkout.
          </p>

          <input
            style={styles.input}
            placeholder="Active Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button
            disabled={!email || !phone}
            style={{
              ...styles.checkoutBtn,
              opacity: !email || !phone ? 0.5 : 1,
            }}
            onClick={checkout}
          >
            Proceed To Checkout
          </button>

          <button style={styles.clearBtn} onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#f5f7fb",
  },

  heading: {
    marginBottom: "25px",
    textAlign: "center",
  },

  emptyBox: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 5px 20px rgba(0,0,0,.08)",
  },

  card: {
    display: "flex",
    gap: "20px",
    background: "white",
    marginBottom: "20px",
    borderRadius: "18px",
    padding: "18px",
    boxShadow: "0 6px 20px rgba(0,0,0,.08)",
    flexWrap: "wrap",
  },

  image: {
    width: "300px",
    height: "300px",
    borderRadius: "12px",
    objectFit: "cover",
  },

  content: {
    flex: 1,
  },

  price: {
    fontWeight: "bold",
    color: "#1e40af",
    marginBottom: "15px",
  },

  qtyContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
  },

  qtyBtn: {
    width: "38px",
    height: "38px",
    border: "none",
    borderRadius: "50%",
    background: "#1e40af",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
  },

  qtyText: {
    fontWeight: "bold",
    fontSize: "18px",
  },

  removeBtn: {
    border: "none",
    background: "#ef4444",
    color: "white",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
  },

  checkoutCard: {
    background: "white",
    marginTop: "30px",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 5px 20px rgba(0,0,0,.08)",
  },

  totalBox: {
    display: "flex",
    justifyContent: "space-between",
    margin: "15px 0",
    fontWeight: "bold",
    fontSize: "20px",
  },

  note: {
    color: "#64748b",
    marginBottom: "20px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
  },

  checkoutBtn: {
    width: "100%",
    padding: "15px",
    border: "none",
    background: "#1e40af",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    marginBottom: "15px",
    fontSize: "16px",
    fontWeight: "bold",
  },

  clearBtn: {
    width: "100%",
    padding: "15px",
    border: "none",
    background: "#ef4444",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
};
