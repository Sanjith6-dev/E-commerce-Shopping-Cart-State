import { CartProvider } from "./context/CartProvider";
import CartIcon from "./components/CartIcon";
import ProductCard from "./components/ProductCard";
import CheckoutPage from "./components/CheckoutPage";

function App() {
  return (
    <CartProvider>
      <CartIcon />

      <ProductCard product={{ id: "p1", name: "Shoe", price: 999 }} />
      <ProductCard product={{ id: "p2", name: "Watch", price: 1999 }} />

      <CheckoutPage />
    </CartProvider>
  );
}

export default App;
