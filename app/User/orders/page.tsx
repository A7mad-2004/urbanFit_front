import type { Metadata } from "next";
import OrdersContent from "./components/OrdersContent";
import "./orders.css";

export const metadata: Metadata = {
  title: "طلباتي",
  description: "متابعة طلباتك وحالتها",
};

export default function OrdersPage() {
  return <OrdersContent />;
}
