"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import OrderCard from "./components/OrderCard";
import EmptyOrders from "./components/EmptyOrders";
import "./orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [status, setStatus] = useState(""); // "" = الكل
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [cancellingId, setCancellingId] = useState<number | null>(null); // لتحديد أي طلب عم يتلغى

  // جلب الطلبات من الباك إند (كل ما تتغير الحالة أو الصفحة)
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
          params: { status: status || undefined, page },
          withCredentials: true,
        });
        setOrders(res.data.data.orders || []);
        setLastPage(res.data.data.pagination.last_page || 1);
        setError("");
      } catch (error: any) {
        console.error("خطأ في جلب الطلبات", error);
        if (error.response?.status === 401) {
          // التوكن منتهي → نرجعه على تسجيل الدخول
          router.push("/login");
          return;
        }
        setError(error.response?.data?.message || "تعذر جلب الطلبات");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [status, page, router]);

  // تغيير فلتر الحالة
  const handleFilter = (value: string) => {
    if (value === status) return;
    setLoading(true);
    setSuccess("");
    setStatus(value);
    setPage(1); // نرجع لأول صفحة
  };

  // تغيير الصفحة
  const handlePage = (value: number) => {
    if (value < 1 || value > lastPage || value === page) return;
    setLoading(true);
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // إلغاء طلب
  const handleCancel = async (orderId: number) => {
    if (!confirm("هل أنت متأكد من إلغاء هذا الطلب؟")) return;

    setCancellingId(orderId);
    setSuccess("");
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/orders/${orderId}`,
        { withCredentials: true },
      );

      if (status === "قيد_المراجعة") {
        // إذا الفلتر "قيد المراجعة" → الطلب الملغي بنشيله من القائمة
        setOrders(orders.filter((order) => order.id !== orderId));
      } else {
        // غير هيك → بنغير حالته لملغي
        setOrders(
          orders.map((order) =>
            order.id === orderId ? { ...order, status: "ملغي" } : order,
          ),
        );
      }
      setSuccess(res.data.message || "تم إلغاء الطلب بنجاح");
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء إلغاء الطلب");
    } finally {
      setCancellingId(null);
    }
  };

  // أزرار الفلتر (القيم نفس اللي بقاعدة البيانات)
  const filters = [
    { value: "", label: "الكل" },
    { value: "قيد_المراجعة", label: "قيد المراجعة" },
    { value: "مقبول", label: "مقبول" },
    { value: "مرفوض", label: "مرفوض" },
    { value: "مرجع", label: "مرجع" },
    { value: "ملغي", label: "ملغي" },
  ];

  return (
    <div className={`uf-orders ${inter.className}`}>

      {/* ===== HEADER ===== */}
      <header className="page-header">
        <div className="container">
          <h1>
            <i className="fas fa-box"></i> طلباتي
          </h1>
          <nav className="breadcrumb-custom">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <span>طلباتي</span>
          </nav>
        </div>
      </header>

      {/* ===== ORDERS PAGE ===== */}
      <section className="orders-page">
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

          <div className="orders-filter">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`filter-tab ${status === filter.value ? "active" : ""}`}
                onClick={() => handleFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="loading-box">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : orders.length > 0 ? (
            <>
              <div className="orders-list">
                {orders.map((order, index) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    index={index}
                    cancelling={cancellingId === order.id}
                    onCancel={handleCancel}
                  />
                ))}
              </div>

              {/* الصفحات (بتظهر بس إذا في أكثر من صفحة) */}
              {lastPage > 1 && (
                <div className="pagination-wrapper">
                  <ul className="pagination">
                    <li>
                      <button onClick={() => handlePage(page - 1)} disabled={page === 1}>
                        ›
                      </button>
                    </li>
                    {Array.from({ length: lastPage }, (_, i) => i + 1).map((number) => (
                      <li key={number} className={number === page ? "active" : ""}>
                        <button onClick={() => handlePage(number)}>{number}</button>
                      </li>
                    ))}
                    <li>
                      <button onClick={() => handlePage(page + 1)} disabled={page === lastPage}>
                        ‹
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </>
          ) : (
            !error && (
              <EmptyOrders filtered={status !== ""} onShowAll={() => handleFilter("")} />
            )
          )}
        </div>
      </section>
    </div>
  );
}
