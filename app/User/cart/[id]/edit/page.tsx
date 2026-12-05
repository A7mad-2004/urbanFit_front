"use client";

import { useState, useEffect, Suspense, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import "./edit.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

// 1. تعريف شكل المنتج (حسب ما يرجعه UserProductController@edit)
interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number | string;
  size: string | null; // المقاسات مفصولة بفاصلة "S,M,L"
  quantity: number;
  sku?: string | null;
  image_url?: string | null;
  image_path?: string | null;
  created_at: string;
  category?: { id: number; name: string } | null;
}

function EditCartItemPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>(); // رقم عنصر السلة من الرابط /User/cart/5/edit

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // جلب عنصر السلة والمنتج تبعه
  useEffect(() => {
    const fetchCartItem = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/cart/${id}/edit`, {
          withCredentials: true,
        });
        setProduct(res.data.data.product);
        setQuantity(res.data.data.cart_item.quantity || 1);
        setSize(res.data.data.cart_item.size || "");
      } catch (error: any) {
        console.error("خطأ في جلب عنصر السلة", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    fetchCartItem();
  }, [id, router]);

  // حفظ التعديل
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setError("");

    if (quantity < 1 || quantity > product.quantity) {
      setError(`الكمية لازم تكون بين 1 و ${product.quantity}`);
      return;
    }

    setSaving(true);
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/cart/${id}/update`,
        { quantity, size: size || null },
        { withCredentials: true },
      );
      router.push("/User/cart"); // نرجع للسلة بعد التحديث
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء تحديث الكمية");
      setSaving(false);
    }
  };

  // الصورة: image_url إذا الباك إند بعتها، وإلا من image_path (storage)
  const imageUrl = product
    ? product.image_url ||
      (product.image_path
        ? `${process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "")}/storage/${product.image_path}`
        : null)
    : null;

  // المقاسات المتاحة (ولو المقاس المحفوظ مش منهم بنضيفه عشان ما يضيع)
  const sizes = product?.size ? product.size.split(",").map((item) => item.trim()) : [];
  if (size && sizes.length > 0 && !sizes.includes(size)) sizes.unshift(size);

  return (
    <div className={`uf-cart-edit ${inter.className}`}>
      {/* ===== HEADER ===== */}
      <header className="page-header">
        <div className="container">
          <h1>
            <i className="fas fa-edit"></i> تعديل الكمية
          </h1>
          <nav className="breadcrumb-custom">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <Link href="/User/cart">سلة التسوق</Link>
            <i className="fas fa-chevron-left"></i>
            <span>تعديل الكمية</span>
          </nav>
        </div>
      </header>

      {/* ===== PRODUCT DETAIL ===== */}
      <section className="product-detail">
        {loading ? (
          <div className="edit-loading">
            <i className="fas fa-spinner fa-spin"></i>
            جاري التحميل...
          </div>
        ) : notFound || !product ? (
          <div className="alert-box error center">
            <i className="fas fa-exclamation-triangle"></i> عذرًا، هذا المنتج لست انت صاحبه.
          </div>
        ) : (
          <div className="product-detail-grid">
            {/* ===== الصورة ===== */}
            <div className="product-gallery">
              {imageUrl ? (
                <img src={imageUrl} alt={product.name} className="main-image" />
              ) : (
                <div className="no-image">
                  <i className="fas fa-image"></i>
                </div>
              )}
            </div>

            {/* ===== المعلومات ===== */}
            <div className="product-info-detail">
              <div className="product-category-badge">
                <i className="fas fa-tag"></i> {product.category?.name ?? "بدون تصنيف"}
              </div>

              {error && (
                <div className="alert-box error">
                  <span>
                    <i className="fas fa-times-circle"></i> <strong>خطأ!</strong> {error}
                  </span>
                  <button onClick={() => setError("")}>×</button>
                </div>
              )}

              <h1>{product.name}</h1>

              <div className="product-price-detail">
                <span className="new">{Number(product.price).toFixed(2)} شيكل</span>
              </div>

              <div className="product-stock">
                <span className="in-stock">
                  <i className="fas fa-check-circle"></i> متوفر
                </span>
                <span className="stock-count">{product.quantity} قطعة متبقية</span>
              </div>

              <div className="product-description">
                <h3>الوصف</h3>
                <p>{product.description || "لا يوجد وصف لهذا المنتج"}</p>
              </div>

              {/* ===== FORM ===== */}
              <form onSubmit={handleSubmit}>
                {/* المقاس والكمية جنب بعض */}
                <div className="form-row">
                  <div>
                    {sizes.length > 0 && (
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
                          {sizes.map((item) => (
                            <option key={item} value={item}>
                              {item}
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
                      <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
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

                {/* زر التحديث بالعرض الكامل */}
                <button type="submit" className="btn-update" disabled={saving}>
                  <i className="fas fa-save"></i> {saving ? "جاري التحديث..." : "تحديث الكمية"}
                </button>
              </form>

              {/* زر الإلغاء بالعرض الكامل */}
              <Link href="/User/cart" className="btn-cancel">
                <i className="fas fa-times"></i> إلغاء
              </Link>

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
      </section>
    </div>
  );
}

// useParams لازم يكون جوا Suspense (نفس فكرة صفحة login)
export default function Edit_Cart_Item_Page() {
  return (
    <Suspense fallback={null}>
      <EditCartItemPage />
    </Suspense>
  );
}
