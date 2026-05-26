import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import SafeImage from "./SafeImage";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));

    alert(`${product.name} added to cart successfully`);
  };

  return (
    <div data-aos="fade-up" className="card">
      <span className="tag">{product.tag}</span>

      <SafeImage
        src={product.image}
        fallback={product.fallbackImage}
        alt={product.name}
      />

      <h3>{product.name}</h3>
      <p>₦ {product.price.toLocaleString()}</p>

      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}
