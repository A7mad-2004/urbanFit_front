import type { Metadata } from "next";
import CartContent from "./components/CartContent";
import "./cart.css";

export const metadata: Metadata = {
  title: "سلة التسوق",
  description: "مراجعة المنتجات التي اخترتها في سلة التسوق",
};

export default function CartPage() {
  return <CartContent />;
}
