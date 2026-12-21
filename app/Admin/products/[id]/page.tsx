"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import ProductDetails from "../components/ProductDetails";
import ProductNotFound from "../components/ProductNotFound";
import "../style.css";
import "../form.css";
import "../details.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل المنتج (حسب ما يرجعه productController@show)
interface Product {
  id: number;
  name: string;
  description: string;
  status: string;
  price: number;
  size: string | null;
  quantity: number;
  image_url: string | null;
  created_at: string | null;
  is_featured: boolean;
  category: { id: number; name: string } | null;
}

function ShowProduct() {
  const { id } = useParams<{ id: string }>(); // رقم المنتج من الرابط
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");

  // جلب المنتج
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/product/${id}`, {
          withCredentials: true,
        });
        setProduct(res.data.data.product);
      } catch (error: any) {
        console.error("خطأ في جلب المنتج", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setNotFound(true);
        else setError(error.response?.data?.message || "تعذر جلب المنتج");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, router]);

  return (
    <div className={`uf-products ${inter.className}`}>
      {error && (
        <div className="alert error">
          <i className="fas fa-circle-exclamation"></i> {error}
        </div>
      )}

      {loading && (
        <div className="products-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      )}
      {notFound && <ProductNotFound />}
      {product && <ProductDetails product={product} />}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function ShowProductPage() {
  return (
    <Suspense fallback={null}>
      <ShowProduct />
    </Suspense>
  );
}
