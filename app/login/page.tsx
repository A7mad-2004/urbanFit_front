// app/login/page.tsx
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import axios from "axios";
import { useState, FormEvent, useEffect, Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // الباك إند بعد جوجل بيرجعنا على /login?role=... (والكوكي محطوطة)
  // أو /login?error=... إذا صار خطأ
  const googleRole = searchParams.get("role");
  const errorapi = searchParams.get("error");

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // إذا الرابط فيه role → المستخدم راجع من جوجل والكوكي محطوطة
    if (!googleRole) return;
    router.push(googleRole === "admin" ? "/Admin/dashboard" : "/User/landing");
  }, [googleRole, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSuccess("");
    setLoading(true);

    const newErrors: Record<string, string> = {};
    if (!email) newErrors.email = "البريد الإلكتروني مطلوب";
    if (!password) newErrors.password = "كلمة المرور مطلوبة";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/login`,
        { email, password },
        { withCredentials: true },
      );
      console.log("نجاح:", response.data);
      setSuccess("تم تسجيل الدخول بنجاح!");
      setTimeout(() => {
        if (response.data.data === "admin") {
          router.push("/Admin/dashboard");
        } else {
          router.push("/User/landing");
        }
      }, 1200);
    } catch (error: any) {
      if (error.response?.status === 429) {
        const seconds = Number(error.response.headers["retry-after"]);
        setErrors({
          timer: `خلصت محاولاتك، حاول بعد ${Math.ceil(seconds / 3600)} ساعة تقريباً`,
        });
      }
      // 3. التعامل مع الخطأ
      if (error.response?.status === 429) {
        // خلصت الـ 5 محاولات (throttle بالباك إند)
        const wait = error.response.headers["retry-after"] || 60;
        setErrors({
          general: `محاولات كثيرة، حاول مرة أخرى بعد ${wait} ثانية`,
        });
      } else if (error.response) {
        // السيرفر رد بخطأ (مثلاً 401 أو 422)
        setErrors({
          general:
            error.response.data.message || "البريد أو كلمة المرور غير صحيحة",
        });
      } else {
        // السيرفر واقف أو في مشكلة بالشبكة
        setErrors({
          general: "تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك إند.",
        });
      }
      console.error("تفاصيل الخطأ:", error);
    } finally {
      // 4. إيقاف التحميل دائماً (نجح أو فشل)
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-5 bg-[#F5EFE6]">
      {/* ورقة عائمة */}
      <div className="flex flex-col md:flex-row max-w-[1050px] w-full bg-white rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(45,42,38,0.12)]">
        <div className="flex-1 bg-[#E8DCC8] flex flex-col items-center justify-center p-10 md:p-14 text-center relative overflow-hidden">
          {/* دائرة ديكور دافئة */}
          <div className="absolute w-64 h-64 rounded-full bg-[#D97757]/10 -top-10 -right-10" />
          <div className="absolute w-40 h-40 rounded-full bg-[#D97757]/15 bottom-10 left-10" />

          <h2 className="text-2xl md:text-3xl font-bold text-[#2D2A26] mb-3 relative z-10">
            أهلاً بك مجدداً
          </h2>
          <p className="text-[#6B655C] text-base leading-relaxed relative z-10 max-w-xs">
            تسوق أحدث تشكيلات Urban Fit واكتشف إطلالتك القادمة
          </p>
        </div>

        {/* ── القسم الأيسر: النموذج ── */}
        <div className="flex-1 p-8 md:p-12 bg-white">
          {/* الشعار */}
          <div className="mb-8">
            <div className="text-xl font-black tracking-tight text-[#2D2A26]">
              URBAN<span className="text-[#D97757]">FIT</span>
            </div>
            <div className="h-0.5 w-8 bg-[#D97757] mt-1" />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[#2D2A26] mb-2">
            تسجيل الدخول
          </h1>
          <p className="text-[#6B655C] text-sm mb-7">أدخل بياناتك للمتابعة</p>

          {/* رسائل */}
          {errors.general && (
            <div className="text-red-600 text-sm mb-3 bg-red-50 border border-red-200 rounded-lg p-2.5">
              {errors.general}
            </div>
          )}

          {errorapi && (
            <div className="text-red-600 text-sm mb-4 bg-red-50 border border-red-200 rounded-lg p-2.5">
              {errorapi}
            </div>
          )}
          {success && (
            <div className="text-emerald-700 text-sm mb-3 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* البريد */}
            <div className="mb-4">
              <label className="block text-[#2D2A26] text-sm font-semibold mb-1.5">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors({ ...errors, email: "", general: "" });
                }}
                className="w-full px-4 py-3 rounded-xl border border-[#E8DCC8] bg-[#FAF7F2] text-[#2D2A26] placeholder-[#A8A099] text-base outline-none transition-all focus:border-[#D97757] focus:bg-white focus:ring-4 focus:ring-[#D97757]/10"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* كلمة المرور */}
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-[#2D2A26] text-sm font-semibold mb-1.5"
              >
                كلمة المرور
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors({ ...errors, password: "", general: "" });
                  }}
                  className="w-full ps-4 pe-12 py-3 rounded-xl border border-[#E8DCC8] bg-[#FAF7F2] text-[#2D2A26] placeholder-[#A8A099] text-base outline-none transition-all focus:border-[#D97757] focus:bg-white focus:ring-4 focus:ring-[#D97757]/10"
                />
                {/* زر إظهار/إخفاء كلمة المرور — جوا الحقل */}
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
                  }
                  aria-pressed={showPassword}
                  aria-controls="password"
                  className="absolute inset-y-0 end-0 flex items-center justify-center w-12 text-[#A8A099] hover:text-[#D97757] focus-visible:text-[#D97757] outline-none transition-colors"
                >
                  <i
                    className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                    aria-hidden="true"
                  ></i>
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* تذكرني */}
            <div className="flex justify-between items-center my-4">
              <label className="text-[#6B655C] text-sm flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  // معناه
                  onChange={(e) => setRemember(e.target.checked)}
                  className="accent-[#D97757] w-4 h-4 rounded"
                />
                تذكرني
              </label>
              <Link
                href="/forgot-password"
                className="text-[#D97757] text-sm font-semibold hover:text-[#B85C3F] transition-colors"
              >
                نسيت كلمة المرور؟
              </Link>
            </div>

            {/* زر الدخول */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#2D2A26] text-[#F5EFE6] text-base font-semibold transition-all hover:bg-[#1a1815] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          {/* الفاصل */}
          <div className="flex items-center gap-4 my-6 text-[#A8A099] text-xs">
            <div className="flex-1 h-px bg-[#E8DCC8]" />
            <span>أو</span>
            <div className="flex-1 h-px bg-[#E8DCC8]" />
          </div>

          {/* جوجل */}
          <button
            type="button"
            onClick={() => {
              // eslint-disable-next-line @next/next/no-location-assign-relative-destination
              window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
            }}
            className="w-full py-3 rounded-xl border border-[#E8DCC8] bg-white text-[#2D2A26] text-base font-medium transition-all flex items-center justify-center gap-3 hover:bg-[#FAF7F2] hover:border-[#D97757]/40"
          >
            <GoogleIcon />
            إنشاء حساب بحساب جوجل
          </button>

          {/* التسجيل */}
          <div className="text-center mt-6 text-[#6B655C] text-sm">
            ليس لديك حساب؟{" "}
            <Link
              href="/register"
              className="text-[#D97757] font-semibold hover:underline"
            >
              إنشاء حساب جديد
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <Image
      src="/Google_G_logo.svg"
      alt="Google"
      width={22}
      height={22}
      unoptimized
    />
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
