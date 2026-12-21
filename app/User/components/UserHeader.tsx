"use client";

import { useState, useEffect } from "react";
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
  const [cartCount, setCartCount] = useState(0); // عدد المنتجات بالسلة
  const [ordersCount, setOrdersCount] = useState(0); // الطلبات اللي لسا قيد المراجعة
  const [menuOpen, setMenuOpen] = useState(false); // قائمة الروابط على الجوال

  // جلب الأرقام اللي بتطلع على أيقونة السلة والطلبات
  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchCounts = async () => {
      try {
        const [cart, orders] = await Promise.all([
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/cart`, { withCredentials: true }),
          axios.get(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
            params: { status: "قيد_المراجعة" },
            withCredentials: true,
          }),
        ]);
        setCartCount(cart.data.data.items?.length || 0);
        setOrdersCount(orders.data.data.pagination?.total || 0);
      } catch (error) {
        console.error("خطأ في جلب أرقام السلة والطلبات", error);
      }
    };
    fetchCounts();

    // صفحة المنتج بتبعت هالحدث لما يضيف للسلة، فبنحدّث الرقم فوراً
    window.addEventListener("cart-updated", fetchCounts);
    return () => window.removeEventListener("cart-updated", fetchCounts);
  }, [isLoggedIn]);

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
             Urban<span>Fit</span>
          </Link>

          {/* على الجوال بتطلع تحت الهيدر لما يضغط زر القائمة */}
          <ul className={`nav-links ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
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
              {isLoggedIn && cartCount > 0 && (
                <span className="count-badge" aria-label={`${cartCount} منتج بالسلة`}>
                  {cartCount > 9 ? "+9" : cartCount}
                </span>
              )}
            </Link>

            {isLoggedIn ? (
              <>
                <Link href="/User/orders" className="cart-icon" title="طلباتي">
                  {/* الرقم على أيقونة الصندوق مش على الكلمة */}
                  <span className="icon-wrap">
                    <i className="fas fa-box"></i>
                    {ordersCount > 0 && (
                      <span className="count-badge" aria-label={`${ordersCount} طلب قيد المراجعة`}>
                        {ordersCount > 9 ? "+9" : ordersCount}
                      </span>
                    )}
                  </span>{" "}
                  <span className="btn-label">طلباتي</span>
                </Link>
                {active !== "profile" && (
                  <Link href="/User/profile" className="profile-icon" title="حسابي">
                    <i className="fas fa-user"></i>
                  </Link>
                )}
                <button className="btn-logout" onClick={handleLogout} title="تسجيل الخروج">
                  <i className="fas fa-sign-out-alt"></i> <span className="btn-label">تسجيل الخروج</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-login" title="تسجيل الدخول">
                  <i className="fas fa-user"></i> <span className="btn-label">تسجيل الدخول</span>
                </Link>
                <Link href="/register" className="btn-signup" title="إنشاء حساب">
                  <i className="fas fa-user-plus"></i> <span className="btn-label">إنشاء حساب</span>
                </Link>
              </>
            )}

            {/* زر القائمة: بيبين بس على الجوال والتابلت */}
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="القائمة"
              aria-expanded={menuOpen}
            >
              <i className={`fas ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
