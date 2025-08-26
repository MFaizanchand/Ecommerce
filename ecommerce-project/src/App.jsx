
import "./App.css";
import CheckoutPage from "./Pages/CheckoutPage";
import HomePage from "./Pages/HomePage";
import { Route, Routes } from "react-router";
function App() {
  return (
    <Routes>
      <Route>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<CheckoutPage/>} />
      </Route>
    </Routes>
  );
}
export default App;
