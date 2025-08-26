
import "./App.css";
import HomePage from "./Pages/HomePage";
import { Route, Routes } from "react-router";
function App() {
  return (
    <Routes>
      <Route>
        <Route index element={<HomePage />} />
        <Route path="checkout" element={<div>TEst </div>} />
      </Route>
    </Routes>
  );
}
export default App;
