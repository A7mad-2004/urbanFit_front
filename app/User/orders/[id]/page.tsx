import { Suspense } from "react";
import type { Metadata } from "next";
import OrderDetailsContent from "../components/OrderDetailsContent";
import "../orders.css";

export const metadata: Metadata = {
  title: "تفاصيل الطلب",
  description: "تفاصيل الطلب والمنتجات وحالة التوصيل",
};

// useParams و useSearchParams لازم يكونوا جوا Suspense
export default function OrderDetailsPage() {
  return (
    <Suspense fallback={null}>
      <OrderDetailsContent />
    </Suspense>
  );
}
