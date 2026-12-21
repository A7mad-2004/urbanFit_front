"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import OrdersFilter from "./components/OrdersFilter";
import OrdersTable from "./components/OrdersTable";
import Pagination from "../components/Pagination";
import "./orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<any[]>([]);
  const [filters, setFilters] = useState({ order_id: "", status: "", page: 1 });
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatingId, setUpdatingId] = useState<number | null>(null); // الطلب اللي عم تتغير حالته

  // جلب الطلبات (كل ما يتغير فلتر أو صفحة)
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/order`, {
          params: {
            order_id: filters.order_id || undefined,
            status: filters.status || undefined,
            page: filters.page,
          },
          withCredentials: true,
        });
        setOrders(res.data.data.orders || []);
        setLastPage(res.data.data.pagination.last_page);
        setError("");
      } catch (error: any) {
        console.error("خطأ في جلب الطلبات", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setOrders([]);
        setError(error.response?.data?.message || "تعذر جلب الطلبات");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [filters, router]);

  // تغيير فلتر: بنرجع للصفحة الأولى
  const handleFilter = (name: string, value: string) => {
    setLoading(true);
    setSuccess("");
    setFilters((old) => ({ ...old, [name]: value, page: 1 }));
  };

  const handlePage = (page: number) => {
    setLoading(true);
    setSuccess("");
    setFilters((old) => ({ ...old, page }));
  };

  // تحويل طلب مقبول لمرجع
  const handleReturn = async (orderId: number) => {
    if (!confirm("هل أنت متأكد من وضع هذا الطلب كمرجع؟ رح يوصل إيميل للعميل.")) return;

    setUpdatingId(orderId);
    setSuccess("");
    setError("");
    try {
      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/order/${orderId}/status`,
        { status: "مرجع" },
        { withCredentials: true },
      );
      setOrders((old) =>
        old.map((order) => (order.id === orderId ? { ...order, status: "مرجع" } : order)),
      );
      setSuccess(res.data.message);
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء تحديث الطلب");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className={`uf-orders ${inter.className}`}>
      <OrdersFilter filters={filters} onFilter={handleFilter} />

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

      {loading ? (
        <div className="orders-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      ) : (
        <div className="orders-card">
          <OrdersTable orders={orders} updatingId={updatingId} onReturn={handleReturn} />
          {lastPage > 1 && (
            <Pagination page={filters.page} lastPage={lastPage} onPage={handlePage} />
          )}
        </div>
      )}
    </div>
  );
}
