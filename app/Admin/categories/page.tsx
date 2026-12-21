"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import Categories from "./components/Categories";
import EmptyCategories from "./components/EmptyCategories";
// نفس ستايل المنتجات (شبكة كروت)
import "../products/style.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [filters, setFilters] = useState({ name: "", page: 1 });
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null); // التصنيف اللي عم ينحذف

  // جلب التصنيفات (كل ما يتغير البحث أو الصفحة)
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/category`, {
          params: { name: filters.name || undefined, page: filters.page },
          withCredentials: true,
        });
        setCategories(res.data.data.categories || []);
        setLastPage(res.data.data.pagination.last_page);

        // رسالة النجاح الجاية من صفحة الإضافة أو التعديل (بتظهر مرة وحدة)
        const message = sessionStorage.getItem("category_message");
        if (message) {
          setSuccess(message);
          sessionStorage.removeItem("category_message");
        }
      } catch (error: any) {
        console.error("خطأ في جلب التصنيفات", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setCategories([]);
        setError(error.response?.data?.message || "تعذر جلب التصنيفات");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [filters, router]);

  // بحث جديد: بنرجع للصفحة الأولى
  const handleSearch = (value: string) => {
    setLoading(true);
    setSuccess("");
    setError("");
    setFilters({ name: value, page: 1 });
  };

  const handlePage = (page: number) => {
    setLoading(true);
    setSuccess("");
    setError("");
    setFilters((old) => ({ ...old, page }));
  };

  // حذف التصنيف
  const handleDelete = async (id: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا التصنيف؟")) return;

    setDeletingId(id);
    setSuccess("");
    setError("");
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/category/delete/${id}`,
        { withCredentials: true },
      );
      setSuccess(res.data.message);
      // بنجيب الصفحة من جديد، وإذا كان آخر واحد فيها بنرجع للي قبلها
      const isLast = categories.length === 1 && filters.page > 1;
      setFilters((old) => ({ ...old, page: isLast ? old.page - 1 : old.page }));
    } catch (error: any) {
      setError(error.response?.data?.message || "حدث خطأ أثناء حذف التصنيف");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={`uf-products ${inter.className}`}>
      <div className="products-header">
        <SearchBox placeholder="بحث عن تصنيف..." value={filters.name} onSearch={handleSearch} />
        <Link href="/Admin/categories/create" className="btn-add">
          <i className="fas fa-plus"></i> إضافة تصنيف جديد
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
        <>
          {categories.length > 0 ? (
            <Categories categories={categories} deletingId={deletingId} onDelete={handleDelete} />
          ) : (
            !error && <EmptyCategories filtered={filters.name !== ""} />
          )}
          {lastPage > 1 && (
            <Pagination page={filters.page} lastPage={lastPage} onPage={handlePage} />
          )}
        </>
      )}
    </div>
  );
}
