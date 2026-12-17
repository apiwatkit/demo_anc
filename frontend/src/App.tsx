import { Routes, Route } from "react-router-dom";
import PlanSelection from "./pages/PlanSelection";
import Checkout from "./pages/Checkout";
import OrderSummary from "./pages/OrderSummary";
import OrderList from "./pages/admin/OrderList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PlanSelection />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/order-summary" element={<OrderSummary />} />
      <Route path="/admin/orders" element={<OrderList />} />
    </Routes>
  );
}
