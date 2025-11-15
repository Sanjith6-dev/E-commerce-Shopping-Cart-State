import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useContext(CartContext);

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button onClick={() => addItem(product.id, 1)}>
        Add to Cart
      </button>
    </div>
  );
}
