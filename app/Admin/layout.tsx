"use client";

import { useState, Suspense } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import "./layout.css";
import { usePathname } from "next/navigation";

function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const [title, setTitle] = useState("");
  const getPageTitle = () => {
    if (pathname.includes("/Admin/dashboard")) return "لوحة التحكم";
    if (pathname === "/Admin/products/create") return "إضافة منتج جديد";
    if (/^\/Admin\/products\/[^/]+\/edit$/.test(pathname)) return "تعديل المنتج";
    if (pathname.startsWith("/Admin/products/")) return "تفاصيل المنتج";
    if (pathname.includes("/Admin/products")) return "المنتجات";
    if (pathname === "/Admin/categories/create") return "إضافة تصنيف جديد";
    if (pathname.startsWith("/Admin/categories/")) return "تعديل التصنيف";
    if (pathname.includes("/Admin/categories")) return "التصنيفات";
    if (pathname.startsWith("/Admin/AdminOrders/")) return "تفاصيل الطلب";
    if (pathname.includes("/Admin/AdminOrders")) return "الطلبات";
    if (pathname.startsWith("/Admin/customers/")) return "تفاصيل العميل";
    if (pathname.includes("/Admin/customers")) return "العملاء";
    if (pathname === "/Admin/coupons/create") return "إضافة كوبون جديد";
    if (pathname.startsWith("/Admin/coupons/")) return "تعديل الكوبون";
    if (pathname.includes("/Admin/coupons")) return "كوبونات الخصم";
    if (pathname.includes("/Admin/sales-forecast")) return "توقع المبيعات";
    if (pathname.includes("/Admin/customer-analysis")) return "تحليل العملاء";
    return "لوحة التحكم"; // عنوان افتراضي
  };


  return (
    <div className="admin-wrapper">
      {/* 1. السايدبار */}
      <Sidebar
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* 2. المحتوى الرئيسي */}
      <main className="main-content">
        {/* 3. الشريط العلوي */}
        <Topbar
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          title={getPageTitle()}
        />

        {/* 4. محتوى الصفحة الفعلي */}
        <div className="content-area">{children}</div>
      </main>
    </div>
  );
}

// usePathname لازم يكون جوا Suspense عشان الصفحات اللي فيها [id]
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
