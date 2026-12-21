"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import ProductForm from "../components/ProductForm";
import "../style.css";
import "../form.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CreateProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // أخطاء كل حقل

  // جلب التصنيفات للقائمة
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/product/create`, {
          withCredentials: true,
        });
        setCategories(res.data.data.categories || []);
      } catch (error: any) {
        console.error("خطأ في جلب التصنيفات", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setError(error.response?.data?.message || "تعذر جلب التصنيفات");
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, [router]);

  // إضافة المنتج
  const handleSubmit = async (data: FormData) => {
    setSaving(true);
    setError("");
    setErrors({});
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/product/store`,
        data,
        { withCredentials: true },
      );
      // الرسالة بتظهر بصفحة المنتجات بعد التحويل
      sessionStorage.setItem("product_message", res.data.message);
      router.push("/Admin/products");
    } catch (error: any) {
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
        setError("في حقول بدها تعديل، راجع الأخطاء تحت");
      } else {
        setError(error.response?.data?.message || "حدث خطأ أثناء إضافة المنتج");
      }
      setSaving(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className={`uf-products ${inter.className}`}>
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
        <ProductForm
          categories={categories}
          errors={errors}
          saving={saving}
          submitText="حفظ المنتج"
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
