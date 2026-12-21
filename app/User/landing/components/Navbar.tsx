"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface NavbarProps {
  isloggedIn: boolean;
}
export default function Navbar({ isloggedIn }: NavbarProps) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false); // قائمة الروابط على الجوال
  
  const handleLogout = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/logout`,
        {},
        { withCredentials: true }, // الكوكي بيروح لحاله، والسيرفر بيحذفه
      );
    } catch (error) {
      console.error("حدث خطأ أثناء تسجيل الخروج من السيرفر:", error);
    } finally {
      router.refresh();
    }
  };

  return (
    <header className="header" id="header">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            Urban<span>Fit</span>
          </div>
          {/* على الجوال بتطلع تحت الهيدر لما يضغط زر القائمة */}
          <ul className={`nav-links ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
            <li>
              <Link href="#hero">الرئيسية</Link>
            </li>
            <li>
              <Link href="#features">المميزات</Link>
            </li>
            <li>
              <Link href="#products">المنتجات</Link>
            </li>
            <li>
              <Link href="/User/shop">المتجر</Link>
            </li>
            <li>
              <Link href="#testimonials">آراء العملاء</Link>
            </li>
          </ul>
          <div className="nav-actions">
            {isloggedIn ? (
              <Link href="/User/profile" className="btn-login" title="الملف الشخصي">
                <i className="fas fa-user"></i> <span className="btn-label">الملف الشخصي</span>
              </Link>
            ) : (
              <Link href="/login" className="btn-login" title="تسجيل الدخول">
                <i className="fas fa-user"></i> <span className="btn-label">تسجيل الدخول</span>
              </Link>
            )}
            {isloggedIn && (
              <button onClick={handleLogout} className="btn-logout" title="تسجيل خروج">
                <i className="fas fa-sign-out-alt"></i> <span className="btn-label">تسجيل خروج</span>
              </button>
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
