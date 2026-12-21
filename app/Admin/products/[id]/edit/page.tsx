"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import ProductForm from "../../components/ProductForm";
import ProductNotFound from "../../components/ProductNotFound";
import "../../style.css";
import "../../form.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل المنتج (حسب ما يرجعه productController@edit)
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  size: string | null;
  quantity: number;
  category_id: number;
  is_featured: boolean;
  image_url: string | null;
}

function EditProduct() {
  const { id } = useParams<{ id: string }>(); // رقم المنتج من الرابط
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // أخطاء كل حقل

  // جلب بيانات المنتج والتصنيفات
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/product/edit/${id}`, {
          withCredentials: true,
        });
        setProduct(res.data.data.product);
        setCategories(res.data.data.categories || []);
      } catch (error: any) {
        console.error("خطأ في جلب المنتج", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setNotFound(true);
        else setError(error.response?.data?.message || "تعذر جلب المنتج");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, router]);

  // حفظ التعديل
  const handleSubmit = async (data: FormData) => {
    setSaving(true);
    setError("");
    setErrors({});
    try {
      // PHP ما بيقرأ الملفات مع PUT، فبنبعت POST ومعه _method (زي @method('PUT') بالـ Blade)
      data.append("_method", "PUT");
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/product/update/${id}`,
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
        setError(error.response?.data?.message || "حدث خطأ أثناء تعديل المنتج");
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

      {loading && (
        <div className="products-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      )}
      {notFound && <ProductNotFound />}
      {product && (
        <ProductForm
          product={product}
          categories={categories}
          errors={errors}
          saving={saving}
          submitText="تحديث المنتج"
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function EditProductPage() {
  return (
    <Suspense fallback={null}>
      <EditProduct />
    </Suspense>
  );
}
