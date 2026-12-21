"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import Pagination from "../../components/Pagination";
import CustomerInfo from "../components/CustomerInfo";
import CustomerOrders from "../components/CustomerOrders";
// نفس ستايل الطلبات
import "../../AdminOrders/orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل العميل (حسب ما يرجعه customerController@show)
interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  orders_count: number;
  items_count: number;
  total_spent: number;
  created_at: string | null;
}

function CustomerDetails() {
  const { id } = useParams<{ id: string }>(); // رقم العميل من الرابط
  const router = useRouter();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1); // صفحة الطلبات
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // جلب العميل وطلباته (كل ما تتغير صفحة الطلبات)
  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/customer/${id}`, {
          params: { page },
          withCredentials: true,
        });
        setCustomer(res.data.data.customer);
        setOrders(res.data.data.orders || []);
        setLastPage(res.data.data.pagination.last_page);
        setError("");
      } catch (error: any) {
        console.error("خطأ في جلب العميل", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setError("العميل غير موجود");
        else setError(error.response?.data?.message || "تعذر جلب العميل");
      } finally {
        setLoading(false);
      }
    };
    fetchCustomer();
  }, [id, page, router]);

  return (
    <div className={`uf-orders ${inter.className}`}>
      <div className="order-topbar">
        <Link href="/Admin/customers" className="back-link">
          <i className="fas fa-arrow-right"></i> رجوع للعملاء
        </Link>
      </div>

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
      {customer && (
        <>
          <CustomerInfo customer={customer} />
          <div className="orders-card">
            <h3 className="card-title">طلبات العميل المقبولة</h3>
            <CustomerOrders orders={orders} />
            {lastPage > 1 && <Pagination page={page} lastPage={lastPage} onPage={setPage} />}
          </div>
        </>
      )}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function CustomerDetailsPage() {
  return (
    <Suspense fallback={null}>
      <CustomerDetails />
    </Suspense>
  );
}
