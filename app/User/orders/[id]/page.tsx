"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import "../orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

// 1. تعريف شكل تفاصيل الطلب (حسب ما يرجعه الباك إند)
interface OrderDetails {
  id: number;
  status: string;
  total_amount: number;
  created_at: string | null; // في طلبات قديمة بالداتابيز بدون تاريخ
  items_count: number;
  address: string | null;
  payment_method: string | null;
  subtotal: number;
  discount: number;
  coupon: { code: string; discount_amount: number } | null;
  items: {
    id: number;
    quantity: number;
    size: string | null;
    product: {
      id: number;
      name: string;
      price: number;
      image_url: string | null;
    } | null;
  }[];
}

function OrderDetailsPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>(); // رقم الطلب من الرابط /User/orders/5

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cancelling, setCancelling] = useState(false);

  // جلب تفاصيل الطلب
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`,
          { withCredentials: true },
        );
        setOrder(res.data.data);
      } catch (error: any) {
        console.error("خطأ في جلب تفاصيل الطلب", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setError(error.response?.data?.message || "تعذر جلب تفاصيل الطلب");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, router]);

  // إلغاء الطلب
  const handleCancel = async () => {
    if (!order) return;
    if (!confirm("هل أنت متأكد من إلغاء هذا الطلب؟")) return;

    setCancelling(true);
    setError("");
    setSuccess("");
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/orders/${order.id}`,
        { withCredentials: true },
      );
      setOrder({ ...order, status: "ملغي" });
      setSuccess(res.data.message || "تم إلغاء الطلب بنجاح");
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء إلغاء الطلب");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className={`uf-orders ${inter.className}`}>
      {/* ===== HEADER ===== */}
      <header className="page-header">
        <div className="container">
          <h1>
            <i className="fas fa-file-invoice"></i> تفاصيل الطلب
          </h1>
          <nav className="breadcrumb-custom">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <Link href="/User/orders">طلباتي</Link>
            <i className="fas fa-chevron-left"></i>
            <span>{id}</span>
          </nav>
        </div>
      </header>

      {/* ===== ORDER DETAIL ===== */}
      <section className="order-detail-page">
        <div className="container">
          {success && (
            <div className="alert-box success">
              <span>
                <i className="fas fa-check-circle"></i> {success}
              </span>
              <button onClick={() => setSuccess("")}>×</button>
            </div>
          )}

          {error && (
            <div className="alert-box error">
              <span>
                <i className="fas fa-exclamation-circle"></i> {error}
              </span>
              <button onClick={() => setError("")}>×</button>
            </div>
          )}

          {loading ? (
            <div className="loading-box">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : !order ? (
            // الطلب مش موجود أو صار خطأ
            <div className="empty-orders">
              <div className="empty-icon">
                <i className="fas fa-file-circle-xmark"></i>
              </div>
              <h2>الطلب غير موجود</h2>
              <p>ممكن يكون الرابط غلط أو الطلب مش إلك</p>
              <Link href="/User/orders" className="btn-primary">
                <i className="fas fa-arrow-right"></i> العودة إلى الطلبات
              </Link>
            </div>
          ) : (
            <div className="order-detail-card">
              {/* ===== HEADER ===== */}
              <div className="order-detail-header">
                <div>
                  <h2>
                    طلب <span className="order-number">{order.id}</span>
                  </h2>
                  <p className="order-date-detail">
                    <i className="fas fa-calendar-alt"></i>
                    {order.created_at?.slice(0, 10) ?? "—"}
                  </p>
                </div>

                {order.status === "قيد_المراجعة" ? (
                  <span className="order-status status-pending">قيد المراجعة</span>
                ) : order.status === "مقبول" ? (
                  <span className="order-status status-shipped">مقبول</span>
                ) : (
                  <span className="order-status status-cancelled">{order.status}</span>
                )}
              </div>

              {/* ===== معلومات الطلب ===== */}
              <div className="order-info-grid">
                <div className="info-item">
                  <span className="info-label">طريقة الدفع</span>
                  <span className="info-value">{order.payment_method ?? "غير محدد"}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">عنوان الشحن</span>
                  <span className="info-value">{order.address ?? "غير محدد"}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">عدد المنتجات</span>
                  <span className="info-value">{order.items_count} منتج</span>
                </div>
              </div>

              {/* ===== المنتجات ===== */}
              <div className="order-items-section">
                <h3>
                  <i className="fas fa-box"></i> المنتجات
                </h3>

                <div className="order-items-list">
                  {order.items.map((item) => (
                    <div className="order-item-row" key={item.id}>
                      {/* صورة المنتج */}
                      <div className="order-item-image">
                        {item.product?.image_url ? (
                          <img src={item.product.image_url} alt={item.product.name} />
                        ) : (
                          <i className="fas fa-image"></i>
                        )}
                      </div>

                      {/* معلومات المنتج */}
                      <div className="order-item-details">
                        <div className="item-name">
                          {item.product?.name ?? "منتج غير معروف"}
                        </div>
                        <div className="item-meta">
                          {item.size && (
                            <span>
                              <i className="fas fa-ruler"></i> {item.size}
                            </span>
                          )}
                          {item.product && (
                            <span>
                              <i className="fas fa-tag"></i>{" "}
                              {item.product.price.toFixed(2)} شيكل
                            </span>
                          )}
                        </div>
                      </div>

                      {/* السعر والإجمالي */}
                      <div className="order-item-price">
                        <div className="item-quantity">الكمية: {item.quantity}</div>
                        {item.product && (
                          <div className="item-total">
                            {(item.quantity * item.product.price).toFixed(2)} شيكل
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ===== الملخص ===== */}
              <div className="order-summary">
                <div className="summary-item">
                  <span>الإجمالي الفرعي</span>
                  <span>{order.subtotal.toFixed(2)} شيكل</span>
                </div>

                {/* الخصم (يظهر فقط إذا كان في كوبون) */}
                {order.coupon && (
                  <div className="summary-item discount">
                    <span>
                      الخصم
                      <span className="discount-badge">
                        ({order.coupon.discount_amount}%)
                      </span>
                    </span>
                    <span>-{order.discount.toFixed(2)} شيكل</span>
                  </div>
                )}

                <div className="summary-item total">
                  <span>الإجمالي الكلي</span>
                  <span>{order.total_amount.toFixed(2)} شيكل</span>
                </div>
              </div>

              {/* ===== الأزرار ===== */}
              <div className="order-actions">
                <Link href="/User/orders" className="btn-back">
                  <i className="fas fa-arrow-right"></i> العودة إلى الطلبات
                </Link>

                {order.status === "قيد_المراجعة" && (
                  <button className="btn-cancel" onClick={handleCancel} disabled={cancelling}>
                    <i className="fas fa-times"></i>{" "}
                    {cancelling ? "جاري الإلغاء..." : "إلغاء الطلب"}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

// useParams لازم يكون جوا Suspense (نفس فكرة صفحة login)
export default function Order_Details_Page() {
  return (
    <Suspense fallback={null}>
      <OrderDetailsPage />
    </Suspense>
  );
}
