"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import "./UserHeader.css";

// الهيدر المشترك لصفحات اليوزر (المتجر، تفاصيل المنتج، حسابي)
interface UserHeaderProps {
  isLoggedIn: boolean;
  active?: "shop" | "profile"; // الرابط المفعّل
}

export default function UserHeader({ isLoggedIn, active }: UserHeaderProps) {
  const router = useRouter();

  // تسجيل الخروج: الكوكي بيروح لحاله، والسيرفر بيحذفه
  const handleLogout = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/logout`, {}, { withCredentials: true });
    } catch (error) {
      console.error("حدث خطأ أثناء تسجيل الخروج من السيرفر:", error);
    } finally {
      router.push("/login");
    }
  };

  return (
    <header className="uf-header">
      <div className="container">
        <nav className="navbar">
          <Link href="/User/landing" className="logo">
            👟 Urban<span>Fit</span>
          </Link>

          <ul className="nav-links">
            <li>
              <Link href="/User/landing">الرئيسية</Link>
            </li>
            <li>
              <Link href="/User/shop" className={active === "shop" ? "active-link" : ""}>
                المتجر
              </Link>
            </li>
            <li>
              <Link href="/User/landing#features">المميزات</Link>
            </li>
            <li>
              <Link href="/User/landing#testimonials">آراء العملاء</Link>
            </li>
          </ul>

          <div className="nav-actions">
            <Link href="/User/cart" className="cart-icon" title="السلة">
              <i className="fas fa-shopping-cart"></i>
            </Link>

            {isLoggedIn ? (
              <>
                <Link href="/User/orders" className="cart-icon" title="طلباتي">
                  <i className="fas fa-box"></i> طلباتي
                </Link>
                {active !== "profile" && (
                  <Link href="/User/profile" className="profile-icon" title="حسابي">
                    <i className="fas fa-user"></i>
                  </Link>
                )}
                <button className="btn-logout" onClick={handleLogout}>
                  <i className="fas fa-sign-out-alt"></i> تسجيل الخروج
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-login">
                  <i className="fas fa-user"></i> تسجيل الدخول
                </Link>
                <Link href="/register" className="btn-signup">
                  <i className="fas fa-user-plus"></i> إنشاء حساب
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
