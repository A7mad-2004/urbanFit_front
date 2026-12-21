"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import OrderSummary from "../components/OrderSummary";
import CustomerInfo from "../components/CustomerInfo";
import OrderItems from "../components/OrderItems";
import "../orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل الطلب (حسب ما يرجعه adminOrderController@show)
interface Order {
  id: number;
  status: string;
  total_amount: number;
  payment_method: string;
  address: string | null;
  created_at: string | null;
  discount: number;
  user: { id: number; name: string; email: string; phone: string | null } | null;
  coupon: { code: string; discount_amount: number } | null;
  items: {
    id: number;
    quantity: number;
    size: string | null;
    product: { id: number; name: string; price: number; image_url: string | null } | null;
  }[];
}

function OrderDetails() {
  const { id } = useParams<{ id: string }>(); // رقم الطلب من الرابط
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // جلب الطلب
  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/order/${id}`, {
          withCredentials: true,
        });
        setOrder(res.data.data.order);
      } catch (error: any) {
        console.error("خطأ في جلب الطلب", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setError("الطلب غير موجود");
        else setError(error.response?.data?.message || "تعذر جلب الطلب");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, router]);

  // قبول أو رفض الطلب
  const handleStatus = async (status: string) => {
    const action = status === "مقبول" ? "قبول" : "رفض";
    if (!confirm(`هل أنت متأكد من ${action} هذا الطلب؟ رح يوصل إيميل للعميل.`)) return;

    setSaving(true);
    setSuccess("");
    setError("");
    try {
      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/order/${id}/status`,
        { status },
        { withCredentials: true },
      );
      setOrder((old) => old && { ...old, status });
      setSuccess(res.data.message);
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء تحديث الطلب");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={`uf-orders ${inter.className}`}>
      <div className="order-topbar">
        <Link href="/Admin/AdminOrders" className="back-link">
          <i className="fas fa-arrow-right"></i> رجوع للطلبات
        </Link>
        {/* الفاتورة ملف PDF من الباك إند، بس للطلبات المقبولة */}
        {order?.status === "مقبول" && (
          <a
            href={`${process.env.NEXT_PUBLIC_API_URL}/admin/order/${order.id}/invoice`}
            target="_blank"
            className="btn-print"
          >
            <i className="fas fa-print"></i> طباعة الفاتورة
          </a>
        )}
      </div>

      {success && (
        <div className="alert success">
          <i className="fas fa-circle-check"></i> {success}
        </div>
      )}
      {error && (
        <div className="alert error">
          <i className="fas fa-circle-exclamation"></i> {error}
        </div>
      )}

      {loading && (
        <div className="orders-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      )}
      {order && (
        <>
          <div className="order-info">
            <OrderSummary order={order} saving={saving} onStatus={handleStatus} />
            <CustomerInfo user={order.user} address={order.address} />
          </div>
          <OrderItems order={order} />
        </>
      )}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function OrderDetailsPage() {
  return (
    <Suspense fallback={null}>
      <OrderDetails />
    </Suspense>
  );
}
