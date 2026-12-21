"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { checkLogin } from "@/services/authService";
import { Inter } from "next/font/google";
import UserHeader from "../../components/UserHeader";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";
import AddToCartForm from "../components/AddToCartForm";
import "../product.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

// شكل المنتج (حسب ما يرجعه الباك إند)
interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  size: string | null; // المقاسات مفصولة بفاصلة "S,M,L"
  quantity: number;
  sku: string | null;
  image_url: string | null;
  created_at: string | null;
  category: { id: number; name: string } | null;
}

function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>(); // رقم المنتج من الرابط /User/product/5

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // هل المستخدم مسجل دخول؟
  useEffect(() => {
    checkLogin().then(setIsLoggedIn);
  }, []);

  // جلب المنتج
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/product/${id}`, {
          withCredentials: true, // عشان الباك إند يسجل مشاهدة إذا المستخدم مسجل
        });
        setProduct(res.data.data.product);
      } catch (error) {
        console.error("خطأ في جلب المنتج", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  return (
    <div className={`uf-product ${inter.className}`}>
      <UserHeader isLoggedIn={isLoggedIn} />

      <section className="product-detail">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <Link href="/User/shop">المتجر</Link>
            <i className="fas fa-chevron-left"></i>
            <span>{product?.name}</span>
          </nav>

          {loading ? (
            <div className="product-loading">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : !product ? (
            <div className="product-not-found">
              <i className="fas fa-box-open"></i>
              <h3>المنتج غير موجود</h3>
              <p>ممكن يكون انحذف أو الرابط غلط</p>
              <Link href="/User/shop" className="btn-add-cart">
                <i className="fas fa-store"></i> العودة للمتجر
              </Link>
            </div>
          ) : (
            <div className="product-detail-grid">
              <ProductGallery name={product.name} imageUrl={product.image_url} />

              <div className="product-info-detail">
                <ProductInfo product={product} />
                <AddToCartForm product={product} />

                <div className="product-meta">
                  <p>
                    <i className="fas fa-barcode"></i> SKU: {product.sku ?? "N/A"}
                  </p>
                  <p>
                    <i className="fas fa-calendar-alt"></i> تاريخ الإضافة:{" "}
                    {product.created_at?.slice(0, 10)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// useParams لازم يكون جوا Suspense (نفس فكرة صفحة login)
export default function Product_Details_Page() {
  return (
    <Suspense fallback={null}>
      <ProductDetailsPage />
    </Suspense>
  );
}
