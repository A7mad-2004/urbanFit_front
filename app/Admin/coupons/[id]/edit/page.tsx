"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import CouponForm from "../../components/CouponForm";
// نفس ستايل فورم المنتجات
import "../../../products/style.css";
import "../../../products/form.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

// شكل الكوبون (حسب ما يرجعه couponController@edit)
interface Coupon {
  id: number;
  code: string;
  discount_amount: number;
  limited_order: number;
  used_count: number;
}

function EditCoupon() {
  const { id } = useParams<{ id: string }>(); // رقم الكوبون من الرابط
  const router = useRouter();
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({}); // أخطاء كل حقل

  // جلب بيانات الكوبون
  useEffect(() => {
    const fetchCoupon = async () => {
      try {
        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/admin/coupon/edit/${id}`,
          { withCredentials: true },
        );
        setCoupon(res.data.data.coupon);
      } catch (error: any) {
        console.error("خطأ في جلب الكوبون", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        if (error.response?.status === 404) setError("الكوبون غير موجود");
        else setError(error.response?.data?.message || "تعذر جلب الكوبون");
      } finally {
        setLoading(false);
      }
    };
    fetchCoupon();
  }, [id, router]);

  // حفظ التعديل
  const handleSubmit = async (data: FormData) => {
    setSaving(true);
    setError("");
    setErrors({});
    try {
      // ما في ملفات، فبنبعت الحقول JSON عادي مع PUT
      const res = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/admin/coupon/update/${id}`,
        Object.fromEntries(data),
        { withCredentials: true },
      );
      // الرسالة بتظهر بالقائمة بعد التحويل
      sessionStorage.setItem("coupon_message", res.data.message);
      router.push("/Admin/coupons");
    } catch (error: any) {
      if (error.response?.status === 401) {
        router.push("/login");
        return;
      }
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors || {});
        setError("في حقول بدها تعديل، راجع الأخطاء تحت");
      } else {
        setError(error.response?.data?.message || "حدث خطأ أثناء تعديل الكوبون");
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
      {coupon && (
        <CouponForm
          coupon={coupon}
          errors={errors}
          saving={saving}
          submitText="تحديث الكوبون"
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

// useParams لازم يكون جوا Suspense
export default function EditCouponPage() {
  return (
    <Suspense fallback={null}>
      <EditCoupon />
    </Suspense>
  );
}
