"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import UserHeader from "../components/UserHeader";
import "./profile.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");

  // 1. البيانات الشخصية
  const [profile, setProfile] = useState({ name: "", email: "", phone: "" });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [savingProfile, setSavingProfile] = useState(false);

  // 2. كلمة المرور
  const [passwords, setPasswords] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
  const [savingPassword, setSavingPassword] = useState(false);

  // جلب بيانات المستخدم
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
          withCredentials: true,
        });
        const user = res.data.data;
        setProfile({ name: user.name || "", email: user.email || "", phone: user.phone || "" });
      } catch (error: any) {
        console.error("خطأ في جلب بيانات الحساب", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setProfileErrors({ general: error.response?.data?.message || "تعذر جلب بيانات الحساب" });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [router]);

  // لارافيل بيرجع الأخطاء كمصفوفات { email: ["..."] } → بناخد أول رسالة من كل حقل
  const getFieldErrors = (error: any) => {
    const errors = error.response?.data?.errors;
    if (!errors) return { general: error.response?.data?.message || "حدث خطأ، حاول مرة أخرى" };
    const result: Record<string, string> = {};
    for (const key in errors) {
      result[key] = Array.isArray(errors[key]) ? errors[key][0] : errors[key];
    }
    return result;
  };

  // حفظ البيانات الشخصية
  const handleProfileSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setProfileErrors({});
    setSavingProfile(true);
    try {
      const res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/profile`, profile, {
        withCredentials: true,
      });
      setSuccess(res.data.message || "تم تحديث بياناتك بنجاح");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: any) {
      setProfileErrors(getFieldErrors(error));
    } finally {
      setSavingProfile(false);
    }
  };

  // تغيير كلمة المرور
  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setPasswordErrors({});

    if (passwords.password !== passwords.password_confirmation) {
      setPasswordErrors({ password: "كلمات المرور غير متطابقة" });
      return;
    }

    setSavingPassword(true);
    try {
      const res = await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/profile/password`, passwords, {
        withCredentials: true,
      });
      setSuccess(res.data.message || "تم تغيير كلمة المرور بنجاح");
      setPasswords({ current_password: "", password: "", password_confirmation: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error: any) {
      setPasswordErrors(getFieldErrors(error));
    } finally {
      setSavingPassword(false);
    }
  };

  // تسجيل الخروج

  return (
    <div className={`uf-profile ${inter.className}`}>
      {/* الصفحة محمية بالـ proxy، فالمستخدم أكيد مسجل دخول */}
      <UserHeader isLoggedIn={true} active="profile" />

      <section className="profile-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="breadcrumb">
            <Link href="/User/landing">الرئيسية</Link>
            <i className="fas fa-chevron-left"></i>
            <span>حسابي</span>
          </nav>

          <div className="profile-header">
            <h1>
              <i className="fas fa-user-circle"></i> حسابي
            </h1>
            <p className="profile-subtitle">تعديل معلوماتك الشخصية وكلمة المرور</p>
          </div>

          {success && (
            <div className="alert-success">
              <i className="fas fa-circle-check"></i>
              <span>{success}</span>
            </div>
          )}

          {loading ? (
            <div className="profile-loading">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : (
            <div className="profile-grid">
              {/* ===== بيانات الحساب ===== */}
              <div className="profile-card">
                <h3>
                  <i className="fas fa-id-card"></i> البيانات الشخصية
                </h3>
                {profileErrors.general && (
                  <div className="field-error general">{profileErrors.general}</div>
                )}
                <form onSubmit={handleProfileSubmit}>
                  <div className="form-group">
                    <label>الاسم الكامل</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      required
                    />
                    {profileErrors.name && <div className="field-error">{profileErrors.name}</div>}
                  </div>

                  <div className="form-group">
                    <label>البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      required
                    />
                    {profileErrors.email && <div className="field-error">{profileErrors.email}</div>}
                  </div>

                  <div className="form-group">
                    <label>رقم الهاتف</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      required
                    />
                    {profileErrors.phone && <div className="field-error">{profileErrors.phone}</div>}
                  </div>

                  <button type="submit" className="btn-save" disabled={savingProfile}>
                    <i className="fas fa-check"></i>
                    {savingProfile ? "جاري الحفظ..." : "حفظ التعديلات"}
                  </button>
                </form>
              </div>

              {/* ===== تغيير كلمة المرور ===== */}
              <div className="profile-card">
                <h3>
                  <i className="fas fa-lock"></i> تغيير كلمة المرور
                </h3>
                {passwordErrors.general && (
                  <div className="field-error general">{passwordErrors.general}</div>
                )}
                <form onSubmit={handlePasswordSubmit}>
                  <div className="form-group">
                    <label>كلمة المرور الحالية</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      autoComplete="current-password"
                      value={passwords.current_password}
                      onChange={(e) => setPasswords({ ...passwords, current_password: e.target.value })}
                      required
                    />
                    {passwordErrors.current_password && (
                      <div className="field-error">{passwordErrors.current_password}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>كلمة المرور الجديدة</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      value={passwords.password}
                      onChange={(e) => setPasswords({ ...passwords, password: e.target.value })}
                      required
                    />
                    {passwordErrors.password && (
                      <div className="field-error">{passwordErrors.password}</div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>تأكيد كلمة المرور الجديدة</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      value={passwords.password_confirmation}
                      onChange={(e) =>
                        setPasswords({ ...passwords, password_confirmation: e.target.value })
                      }
                      required
                    />
                  </div>

                  <button type="submit" className="btn-save" disabled={savingPassword}>
                    <i className="fas fa-key"></i>
                    {savingPassword ? "جاري التغيير..." : "تغيير كلمة المرور"}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
