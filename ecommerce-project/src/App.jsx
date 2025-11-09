import "./App.css";
import CheckoutPage from "./Pages/checkout/CheckoutPage";
import HomePage from "./Pages/home/HomePage";
import { Route, Routes } from "react-router";
import OrdersPage from "./Pages/Order/OrdersPage";
import TrackingPage from "./Pages/TrackingPage";
import { useEffect, useState } from "react";
import axios from "axios";
function App() {
  const [cart, setCart] = useState([]);
  const loadCart = async () => {
    const res = await axios.get("/api/cart-items?expand=product");
    setCart(res.data);
  };
  useEffect(() => {
    loadCart();
  }, []);

  return (
    <Routes>
      <Route>
        <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
        <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
        <Route path="orders" element={<OrdersPage cart={cart} />} />
        <Route path="tracking" element={<TrackingPage />} />
      </Route>
    </Routes>
  );
}
export default App;
