"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import ProductsFilter from "./components/ProductsFilter";
import Products from "./components/Products";
import EmptyProducts from "./components/EmptyProducts";
import "./style.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// الفلاتر الفاضية (كل المنتجات، الأحدث أول)
const emptyFilters = { name: "", category_id: "", status: "", sort: "latest" };

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [filters, setFilters] = useState(emptyFilters);
  const [deletingId, setDeletingId] = useState<number | null>(null); // لتحديد أي منتج عم ينحذف

  // جلب المنتجات (كل ما يتغير فلتر)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/product`, {
          params: {
            name: filters.name || undefined,
            category_id: filters.category_id || undefined,
            status: filters.status || undefined,
            sort: filters.sort,
          },
          withCredentials: true,
        });
        setProducts(res.data.data.products || []);
        setCategories(res.data.data.categories || []);
        setError("");

        // رسالة النجاح الجاية من صفحة الإضافة أو التعديل (بتظهر مرة وحدة)
        const message = sessionStorage.getItem("product_message");
        if (message) {
          setSuccess(message);
          sessionStorage.removeItem("product_message");
        }
      } catch (error: any) {
        console.error("خطأ في جلب المنتجات", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setProducts([]);
        setError(error.response?.data?.message || "تعذر جلب المنتجات");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [filters, router]);

  // تغيير فلتر واحد
  const handleFilter = (name: string, value: string) => {
    setLoading(true);
    setSuccess("");
    setFilters((old) => ({ ...old, [name]: value }));
  };

  // حذف منتج
  const handleDelete = async (productId: number) => {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;

    setDeletingId(productId);
    setSuccess("");
    setError("");
    try {
      const res = await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/product/delete/${productId}`,
        { withCredentials: true },
      );
      setProducts((old) => old.filter((product) => product.id !== productId));
      setSuccess(res.data.message || "تم حذف المنتج بنجاح");
    } catch (error: any) {
      // مثلاً 409: المنتج موجود في طلبات
      setError(error.response?.data?.message || "حدث خطأ أثناء حذف المنتج");
    } finally {
      setDeletingId(null);
    }
  };

  const hasFilters =
    filters.name !== "" || filters.category_id !== "" || filters.status !== "";

  return (
    <div className={`uf-products ${inter.className}`}>
      <div className="products-header">
        <ProductsFilter filters={filters} categories={categories} onFilter={handleFilter} />
        <Link href="/Admin/products/create" className="btn-add">
          <i className="fas fa-plus"></i> إضافة منتج جديد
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
      ) : products.length > 0 ? (
        <Products products={products} deletingId={deletingId} onDelete={handleDelete} />
      ) : (
        !error && <EmptyProducts filtered={hasFilters} />
      )}
    </div>
  );
}
