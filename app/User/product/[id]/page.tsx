import { Suspense } from "react";
import type { Metadata } from "next";
import axios from "axios";
import ProductDetailsContent from "../components/ProductDetailsContent";
import "../product.css";

// العنوان بيتغير حسب المنتج، فبنجيب اسمه من الباك إند بالسيرفر
export async function generateMetadata({ params }: PageProps<"/User/product/[id]">): Promise<Metadata> {
  const { id } = await params;
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/product/${id}`);
    const product = res.data.data.product;
    return {
      title: product.name,
      description: product.description || "صور المنتج وسعره والمقاسات المتوفرة",
    };
  } catch {
    // لو المنتج مش موجود أو الباك إند واقف بنرجع عنوان عام
    return {
      title: "تفاصيل المنتج",
      description: "صور المنتج وسعره والمقاسات المتوفرة",
    };
  }
}

// useParams و useSearchParams لازم يكونوا جوا Suspense
export default function ProductDetailsPage() {
  return (
    <Suspense fallback={null}>
      <ProductDetailsContent />
    </Suspense>
  );
}
