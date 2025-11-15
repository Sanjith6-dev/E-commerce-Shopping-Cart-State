import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartIcon() {
  const { totalItemCount } = useContext(CartContext);

  return (
    <button className="cart-icon">
      🛒 <span className="badge">{totalItemCount}</span>
    </button>
  );
}
