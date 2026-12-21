"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import CouponsTable from "./components/CouponsTable";
// الشريط العلوي زي المنتجات، والجدول زي الطلبات
import "../products/style.css";
import "../AdminOrders/orders.css";
import "./coupons.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CouponsPage() {
  const router = useRouter();
  const [coupons, setCoupons] = useState<any[]>([]);
  const [filters, setFilters] = useState({ code: "", page: 1 });
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null); // الكوبون اللي عم ينحذف

  // جلب الكوبونات (كل ما يتغير البحث أو الصفحة)
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/coupon`, {
          params: { code: filters.code || undefined, page: filters.page },
          withCredentials: true,
        });
        setCoupons(res.data.data.coupons || []);
        setLastPage(res.data.data.pagination.last_page);

        // رسالة النجاح الجاية من صفحة الإضافة أو التعديل (بتظهر مرة وحدة)
        const message = sessionStorage.getItem("coupon_message");
        if (message) {
          setSuccess(message);
          sessionStorage.removeItem("coupon_message");
        }
      } catch (error: any) {
        console.error("خطأ في جلب الكوبونات", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setCoupons([]);
        setError(error.response?.data?.message || "تعذر جلب الكوبونات");
      } finally {
        setLoading(false);
      }
    };
    fetchCoupons();
  }, [filters, router]);

  // بحث جديد: بنرجع للصفحة الأولى
  const handleSearch = (value: string) => {
    setLoading(true);
    setSuccess("");
    setError("");
    setFilters({ code: value, page: 1 });
  };

  const handlePage = (page: number) => {
    setLoading(true);
    setSuccess("");
    setError("");
    setFilters((old) => ({ ...old, page }));
  };

  // حذف الكوبون
  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا الكوبون؟")) return;

    setDeletingId(id);
    setSuccess("");
    setError("");
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/coupon/delete/${id}`,
        { withCredentials: true },
      );
      setSuccess(res.data.message);
      // بنجيب الصفحة من جديد، وإذا كان آخر واحد فيها بنرجع للي قبلها
      const isLast = coupons.length === 1 && filters.page > 1;
      setFilters((old) => ({ ...old, page: isLast ? old.page - 1 : old.page }));
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء حذف الكوبون");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={`uf-products uf-orders uf-coupons ${inter.className}`}>
      <div className="products-header">
        <SearchBox placeholder="بحث عن كوبون..." value={filters.code} onSearch={handleSearch} />
        <Link href="/Admin/coupons/create" className="btn-add">
          <i className="fas fa-plus"></i> إضافة كوبون جديد
        </Link>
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

      {loading ? (
        <div className="products-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      ) : (
        <div className="orders-card">
          <CouponsTable coupons={coupons} deletingId={deletingId} onDelete={handleDelete} />
          {lastPage > 1 && (
            <Pagination page={filters.page} lastPage={lastPage} onPage={handlePage} />
          )}
        </div>
      )}
    </div>
  );
}
