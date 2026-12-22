import { Suspense } from "react";
import type { Metadata } from "next";
import EditCartItemContent from "../../components/EditCartItemContent";
import "./edit.css";

export const metadata: Metadata = {
  title: "تعديل المنتج في السلة",
  description: "تعديل المقاس والكمية للمنتج في سلة التسوق",
};

// useParams و useSearchParams لازم يكونوا جوا Suspense
export default function EditCartItemPage() {
  return (
    <Suspense fallback={null}>
      <EditCartItemContent />
    </Suspense>
  );
}
