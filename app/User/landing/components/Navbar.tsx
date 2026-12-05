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
          <ul className="nav-links">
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
            <Link href="/User/cart" className="cart-icon">
              <i className="fas fa-shopping-cart"></i>
            </Link>
            {isloggedIn && (
              <Link href="/User/orders" className="cart-icon" title="طلباتي">
                <i className="fas fa-box"></i>
              </Link>
            )}
            {isloggedIn ? (
              <Link href="/User/profile" className="btn-login">
                <i className="fas fa-user"></i> الملف الشخصي
              </Link>
            ) : (
              <Link href="/login" className="btn-login">
                <i className="fas fa-user"></i> تسجيل الدخول
              </Link>
            )}
            {isloggedIn && (
              <button
                onClick={handleLogout}
                className="btn-logout"
                style={{ marginRight: "10px" }}
              >
                <i className="fas fa-sign-out-alt"></i> تسجيل خروج
              </button>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
