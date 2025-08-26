
import "./App.css";
import CheckoutPage from "./Pages/CheckoutPage";
import HomePage from "./Pages/HomePage";
import { Route, Routes } from "react-router";
import OrdersPage from "./Pages/OrdersPage";
import TrackingPage from "./Pages/TrackingPage";
function App() {
  return (
    <Routes>
      <Route>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<CheckoutPage/>} />
        <Route path="orders" element={<OrdersPage/>} />
        <Route path="tracking" element={<TrackingPage/>} />
      </Route>
    </Routes>
  );
}
export default App;
