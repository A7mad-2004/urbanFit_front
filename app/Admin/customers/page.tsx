"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import SearchBox from "../components/SearchBox";
import Pagination from "../components/Pagination";
import CustomersTable from "./components/CustomersTable";
// نفس ستايل الطلبات (جدول)
import "../AdminOrders/orders.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CustomersPage() {
  const router = useRouter();
  const [customers, setCustomers] = useState<any[]>([]);
  const [filters, setFilters] = useState({ search: "", page: 1 });
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // جلب العملاء (كل ما يتغير البحث أو الصفحة)
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/customer`, {
          params: { search: filters.search || undefined, page: filters.page },
          withCredentials: true,
        });
        setCustomers(res.data.data.customers || []);
        setLastPage(res.data.data.pagination.last_page);
        setError("");
      } catch (error: any) {
        console.error("خطأ في جلب العملاء", error);
        if (error.response?.status === 401) {
          router.push("/login");
          return;
        }
        setCustomers([]);
        setError(error.response?.data?.message || "تعذر جلب العملاء");
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, [filters, router]);

  // بحث جديد: بنرجع للصفحة الأولى
  const handleSearch = (value: string) => {
    setLoading(true);
    setFilters({ search: value, page: 1 });
  };

  const handlePage = (page: number) => {
    setLoading(true);
    setFilters((old) => ({ ...old, page }));
  };

  return (
    <div className={`uf-orders ${inter.className}`}>
      <div className="orders-filter">
        <SearchBox
          placeholder="بحث بالاسم أو الإيميل أو الهاتف..."
          value={filters.search}
          onSearch={handleSearch}
        />
      </div>

      {error && (
        <div className="alert error">
          <i className="fas fa-circle-exclamation"></i> {error}
        </div>
      )}

      {loading ? (
        <div className="orders-loading">
          <i className="fas fa-spinner fa-spin"></i>
          جاري التحميل...
        </div>
      ) : (
        <div className="orders-card">
          <CustomersTable customers={customers} />
          {lastPage > 1 && (
            <Pagination page={filters.page} lastPage={lastPage} onPage={handlePage} />
          )}
        </div>
      )}
    </div>
  );
}
