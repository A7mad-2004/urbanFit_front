"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { Inter } from "next/font/google";
import UserHeader from "../components/UserHeader";
import ProfileForm from "./components/ProfileForm";
import PasswordForm from "./components/PasswordForm";
import "./profile.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "600", "700", "800", "900"] });

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // جلب بيانات المستخدم
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
          withCredentials: true,
        });
        const data = res.data.data;
        setUser({ name: data.name || "", email: data.email || "", phone: data.phone || "" });
      } catch (error: any) {
        console.error("خطأ في جلب بيانات الحساب", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setError(error.response?.data?.message || "تعذر جلب بيانات الحساب");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [router]);

  // رسالة النجاح من أي فورم (بنطلع لفوق عشان تبين)
  const handleSuccess = (message: string) => {
    setSuccess(message);
    if (message) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`uf-profile ${inter.className}`}>
      {/* الصفحة محمية بالـ proxy، فالمستخدم أكيد مسجل دخول */}
      <UserHeader isLoggedIn={true} active="profile" />

      <section className="profile-page">
        <div className="container">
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
          {error && <div className="field-error general">{error}</div>}

          {loading ? (
            <div className="profile-loading">
              <i className="fas fa-spinner fa-spin"></i>
              جاري التحميل...
            </div>
          ) : (
            <div className="profile-grid">
              <ProfileForm user={user} onSuccess={handleSuccess} />
              <PasswordForm onSuccess={handleSuccess} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
