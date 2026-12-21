"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import CategoryForm from "../components/CategoryForm";
// نفس ستايل فورم المنتجات
import "../../products/style.css";
import "../../products/form.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CreateCategoryPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // أخطاء كل حقل

  // إضافة التصنيف
  const handleSubmit = async (data: FormData) => {
    setSaving(true);
    setError("");
    setErrors({});
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/category/store`,
        data,
        { withCredentials: true },
      );
      // الرسالة بتظهر بالقائمة بعد التحويل
      sessionStorage.setItem("category_message", res.data.message);
      router.push("/Admin/categories");
    } catch (error: any) {
      if (error.response?.status === 401) {
        router.push("/login");
        return;
      }
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
        setError("في حقول بدها تعديل، راجع الأخطاء تحت");
      } else {
        setError(error.response?.data?.message || "حدث خطأ أثناء إضافة التصنيف");
      }
      setSaving(false);
    }
  };

  return (
    <div className={`uf-products ${inter.className}`}>
      {error && (
        <div className="alert error">
          <i className="fas fa-circle-exclamation"></i> {error}
        </div>
      )}

      <CategoryForm errors={errors} saving={saving} submitText="حفظ التصنيف" onSubmit={handleSubmit} />
    </div>
  );
}
