import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CheckoutPage() {
  const { cartItems, removeItem, clearCart } = useContext(CartContext);

  const productList = Object.entries(cartItems); // [ [id, qty], ... ]

  return (
    <div>
      <h2>Checkout</h2>

      {productList.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {productList.map(([id, qty]) => (
              <li key={id}>
                Product ID: {id} — Qty: {qty}
                <button onClick={() => removeItem(id)}>Remove</button>
              </li>
            ))}
          </ul>

          <button onClick={clearCart} style={{ marginTop: "10px" }}>
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}
