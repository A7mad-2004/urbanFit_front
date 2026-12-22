import { Suspense } from "react";
import type { Metadata } from "next";
import ShopContent from "./components/ShopContent";
import "./shop.css";

export const metadata: Metadata = {
  title: "المتجر",
  description: "تصفح كل منتجات UrbanFit وفلترها حسب التصنيف والسعر",
};

// useParams و useSearchParams لازم يكونوا جوا Suspense
export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopContent />
    </Suspense>
  );
}
