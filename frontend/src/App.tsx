import { Routes, Route } from "react-router-dom";

import PlanSelection from "./pages/PlanSelection";
import Checkout from "./pages/Checkout";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PlanSelection />} />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
}
