"use client";

import { useState, useEffect, Suspense, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { checkLogin } from "@/services/authService";
import { Inter } from "next/font/google";
import UserHeader from "../../components/UserHeader";
import "../product.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

// 1. تعريف شكل المنتج (حسب ما يرجعه الباك إند)
interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  size: string | null; // المقاسات مفصولة بفاصلة "S,M,L"
  quantity: number;
  sku?: string | null;
  image_url: string | null;
  created_at: string;
  category: { id: number; name: string } | null;
}

function ProductDetailsPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>(); // رقم المنتج من الرابط /User/product/5

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // الفورم
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  // رسالة فوق الفورم: success / warning (موجود بالسلة) / error
  const [alert, setAlert] = useState<{ type: string; text: string } | null>(null);

  // هل المستخدم مسجل دخول؟
  useEffect(() => {
    checkLogin()
    .then(setIsLoggedIn);
  }, []);

  // جلب المنتج
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/product/${id}`, {
          withCredentials: true, // عشان الباك إند يسجل مشاهدة إذا المستخدم مسجل
        });
        const data: Product = res.data.data;
        setProduct(data);
        // أول مقاس هو الافتراضي
        if (data.size) setSize(data.size.split(",")[0].trim());
      } catch (error: any) {
        console.error("خطأ في جلب المنتج", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);


  // إضافة للسلة
  const handleAddToCart = async (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setAlert(null);

    if (quantity < 1 || quantity > product.quantity) {
      setAlert({ type: "error", text: `الكمية لازم تكون بين 1 و ${product.quantity}` });
      return;
    }

    setAdding(true);
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/${product.id}/add`,
        { size: size || null, quantity },
        { withCredentials: true },
      );
      setAlert({ type: "success", text: "تم إضافة المنتج إلى السلة بنجاح." });
    } catch (error: any) {
      if (error.response?.status === 401) {
        // لازم يسجل دخول قبل ما يضيف للسلة
        router.push("/login");
      } else if (error.response?.status === 409) {
        setAlert({ type: "warning", text: "هذا المنتج موجود بالفعل في السلة." });
      } else {
        setAlert({
          type: "error",
          text: error.response?.data?.message || "حدث خطأ أثناء الإضافة للسلة",
        });
      }
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className={`uf-product ${inter.className}`}>
      <UserHeader isLoggedIn={isLoggedIn} />

      <section className="product-detail">
        <div className="container">
          {/* Breadcrumb */}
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
          ) : notFound || !product ? (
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
              {/* ===== صورة المنتج ===== */}
              <div className="product-gallery">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} className="main-image" />
                ) : (
                  <div className="no-image">
                    <i className="fas fa-image"></i>
                  </div>
                )}
              </div>

              {/* ===== معلومات المنتج ===== */}
              <div className="product-info-detail">
                <div className="product-category-badge">
                  <i className="fas fa-tag"></i> {product.category?.name ?? "بدون تصنيف"}
                </div>

                {alert && (
                  <div className={`alert-box ${alert.type}`}>
                    <span>
                      <i
                        className={`fas ${
                          alert.type === "success"
                            ? "fa-check-circle"
                            : alert.type === "warning"
                              ? "fa-exclamation-triangle"
                              : "fa-times-circle"
                        }`}
                      ></i>{" "}
                      <strong>
                        {alert.type === "success" ? "تم!" : alert.type === "warning" ? "تنبيه!" : "خطأ!"}
                      </strong>{" "}
                      {alert.text}
                    </span>
                    <button onClick={() => setAlert(null)}>×</button>
                  </div>
                )}

                <h1>{product.name}</h1>

                {/* السعر */}
                <div className="product-price-detail">
                  {product.price ? (
                    <span className="new">{Number(product.price).toFixed(2)} شيكل</span>
                  ) : (
                    <span className="new">السعر غير متوفر</span>
                  )}
                </div>

                {/* المخزون */}
                <div className="product-stock">
                  {product.quantity > 0 ? (
                    <>
                      <span className="in-stock">
                        <i className="fas fa-check-circle"></i> متوفر
                      </span>
                      {product.quantity <= 5 ? (
                        <span className="stock-warning">تبقى {product.quantity} قطعة فقط!</span>
                      ) : (
                        <span className="stock-count">{product.quantity} قطعة متبقية</span>
                      )}
                    </>
                  ) : (
                    <span className="out-of-stock">
                      <i className="fas fa-times-circle"></i> غير متوفر
                    </span>
                  )}
                </div>

                {/* الوصف */}
                <div className="product-description">
                  <h3>الوصف</h3>
                  <p>{product.description || "لا يوجد وصف لهذا المنتج"}</p>
                </div>

                {/* أزرار الإضافة */}
                <div className="product-actions-detail">
                  {product.quantity > 0 ? (
                    <form onSubmit={handleAddToCart}>
                      <div className="form-row">
                        <div>
                          {product.size && (
                            <>
                              <label htmlFor="size" className="form-label">
                                المقاس
                              </label>
                              <select
                                id="size"
                                className="size-select"
                                value={size}
                                onChange={(e) => setSize(e.target.value)}
                              >
                                {product.size.split(",").map((item) => (
                                  <option key={item.trim()} value={item.trim()}>
                                    {item.trim()}
                                  </option>
                                ))}
                              </select>
                            </>
                          )}
                        </div>

                        <div>
                          <label htmlFor="quantity" className="form-label">
                            الكمية
                          </label>
                          <div className="quantity-selector">
                            <button
                              type="button"
                              onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            >
                              −
                            </button>
                            <input
                              id="quantity"
                              type="number"
                              min={1}
                              max={product.quantity}
                              value={quantity}
                              onChange={(e) => setQuantity(Number(e.target.value))}
                            />
                            <button
                              type="button"
                              onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="cart-actions-row">
                        <button type="submit" className="btn-add-cart" disabled={adding}>
                          <i className="fas fa-shopping-cart"></i>
                          {adding ? "جاري الإضافة..." : "أضف إلى السلة"}
                        </button>
                        <Link href="/User/cart" className="btn-view-cart" title="عرض السلة">
                          <i className="fas fa-shopping-cart"></i>
                        </Link>
                      </div>
                    </form>
                  ) : (
                    <button className="btn-add-cart disabled" disabled>
                      <i className="fas fa-times"></i> غير متوفر
                    </button>
                  )}
                </div>

                {/* معلومات إضافية */}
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
