"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import CategoryForm from "../../components/CategoryForm";
// نفس ستايل فورم المنتجات
import "../../../products/style.css";
import "../../../products/form.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل التصنيف (حسب ما يرجعه categoryController@edit)
interface Category {
  id: number;
  name: string;
  image_url: string | null;
}

function EditCategory() {
  const { id } = useParams<{ id: string }>(); // رقم التصنيف من الرابط
  const router = useRouter();
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // أخطاء كل حقل

  // جلب بيانات التصنيف
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/admin/category/edit/${id}`,
          { withCredentials: true },
        );
        setCategory(res.data.data.category);
      } catch (error: any) {
        console.error("خطأ في جلب التصنيف", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setError("التصنيف غير موجود");
        else setError(error.response?.data?.message || "تعذر جلب التصنيف");
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id, router]);

  // حفظ التعديل
  const handleSubmit = async (data: FormData) => {
    setSaving(true);
    setError("");
    setErrors({});
    try {
      // PHP ما بيقرأ الملفات مع PUT، فبنبعت POST ومعه _method
      data.append("_method", "PUT");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/category/update/${id}`,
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
        setError(error.response?.data?.message || "حدث خطأ أثناء تعديل التصنيف");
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

      {loading && (
        <div className="products-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      )}
      {category && (
        <CategoryForm
          category={category}
          errors={errors}
          saving={saving}
          submitText="تحديث التصنيف"
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function EditCategoryPage() {
  return (
    <Suspense fallback={null}>
      <EditCategory />
    </Suspense>
  );
}
