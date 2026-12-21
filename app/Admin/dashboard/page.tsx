"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import StatsCards from "./components/StatsCards";
import RecentOrders from "./components/RecentOrders";
import "./dashboard.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function DashboardPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    sales: 0,
    order_count: 0,
    user_count: 0,
    order_statuses: {},
    new_users: 0,
    buyers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // جلب الإحصائيات وآخر الطلبات
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/dashboard`, {
          withCredentials: true,
        });
        setOrders(res.data.orders || []);
        setStats({
          sales: res.data.sales ?? 0,
          order_count: res.data.order_count ?? 0,
          user_count: res.data.user_count ?? 0,
          order_statuses: res.data.order_statuses ?? {},
          new_users: res.data.new_users ?? 0,
          buyers: res.data.buyers ?? 0,
        });
      } catch (error: any) {
        console.error("خطأ في جلب بيانات لوحة التحكم", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setError(error.response?.data?.message || "تعذر جلب بيانات لوحة التحكم");
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, [router]);

  return (
    <div className={`uf-dashboard ${inter.className}`}>
      {loading ? (
        <div className="dashboard-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      ) : error ? (
        <div className="dashboard-error">
          <i className="fas fa-exclamation-circle"></i> {error}
        </div>
      ) : (
        <>
          <StatsCards stats={stats} />
          <RecentOrders orders={orders} />
        </>
      )}
    </div>
  );
}
