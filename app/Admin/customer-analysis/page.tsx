"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import AnalyzeStart from "../components/AnalyzeStart";
import AnalyzeButton from "../components/AnalyzeButton";
import Pagination from "../components/Pagination";
import SegmentCards from "./components/SegmentCards";
import RfmTable from "./components/RfmTable";
import NoOrders from "./components/NoOrders";
// نفس ستايل الطلبات (جدول) + ستايل الصفحة
import "../AdminOrders/orders.css";
import "./analysis.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export default function CustomerAnalysisPage() {
  const router = useRouter();
  const [customers, setCustomers] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, counts: {} as Record<string, number> });
  const [filters, setFilters] = useState({ segment: "", page: 1 });
  const [lastPage, setLastPage] = useState(1);
  const [noOrders, setNoOrders] = useState(false); // ما في طلبات مقبولة
  const [done, setDone] = useState(false); // خلص التحليل؟
  const [analyzing, setAnalyzing] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [error, setError] = useState("");

  // لو انتهت الجلسة بنرجعه لتسجيل الدخول
  const handleError = (error: any, message: string) => {
    console.error(message, error);
    if (error.response?.status === 401) {
      router.push("/login");
      return;
    }
    setError(error.response?.data?.message || message);
  };

  // جلب نتائج التحليل المحفوظة (بفلتر الفئة والصفحة)
  const loadResults = async (segment: string, page: number) => {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/rfm`, {
      params: { segment: segment || undefined, page },
      withCredentials: true,
    });
    setCustomers(res.data.customers.data || []);
    setLastPage(res.data.customers.last_page);
    setStats({
      total: res.data.statistics.total_customers,
      // الباك بيرجع [] بدل {} لما ما في نتائج
      counts: Array.isArray(res.data.statistics.segments) ? {} : res.data.statistics.segments,
    });
    setFilters({ segment, page });
  };

  // زر التحليل: بيحلل العملاء من جديد وبعدين بيجيب النتائج
  const handleAnalyze = async () => {
    setAnalyzing(true);
    setError("");
    try {
      // بنستنى ثانية ونص على الأقل عشان تبين حركة التحليل
      const [res] = await Promise.all([
        axios.post(`${process.env.NEXT_PUBLIC_API_URL}/admin/rfm/analyze`, {}, { withCredentials: true }),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      // الباك بيرجع نص بدل object إذا ما في ولا طلب مقبول
      if (typeof res.data.data === "string") {
        setNoOrders(true);
      } else {
        setNoOrders(false);
        await loadResults("", 1);
      }
      setDone(true);
    } catch (error: any) {
      handleError(error, "تعذر تحليل العملاء");
      setDone(false); // بنرجع لكرت البداية وفيه الخطأ
    } finally {
      setAnalyzing(false);
    }
  };

  // تغيير الفئة أو الصفحة
  const handleFilter = async (segment: string, page: number) => {
    setTableLoading(true);
    setError("");
    try {
      await loadResults(segment, page);
    } catch (error: any) {
      handleError(error, "تعذر جلب نتائج التحليل");
    } finally {
      setTableLoading(false);
    }
  };

  return (
    <div className={`uf-orders uf-analysis ${inter.className}`}>
      {!done ? (
        <AnalyzeStart
          icon="fa-users-viewfinder"
          title="تحليل العملاء"
          text="بنقسم العملاء لفئات حسب آخر مرة طلبوا، وعدد طلباتهم، وقديش دفعوا (تحليل RFM)."
          buttonText="حلّل العملاء"
          loading={analyzing}
          error={error}
          onAnalyze={handleAnalyze}
        />
      ) : (
        <div className="analysis-result">
          {noOrders ? (
            <NoOrders />
          ) : (
            <>
              <SegmentCards
                total={stats.total}
                counts={stats.counts}
                active={filters.segment}
                onSelect={(segment) => handleFilter(segment, 1)}
              />

              {error && (
                <div className="alert error">
                  <i className="fas fa-circle-exclamation"></i> {error}
                </div>
              )}

              {tableLoading ? (
                <div className="orders-loading">
                  <i className="fas fa-spinner fa-spin"></i>
                  جاري التحميل...
                </div>
              ) : (
                <div className="orders-card">
                  <RfmTable customers={customers} />
                  {lastPage > 1 && (
                    <Pagination
                      page={filters.page}
                      lastPage={lastPage}
                      onPage={(page) => handleFilter(filters.segment, page)}
                    />
                  )}
                </div>
              )}
            </>
          )}

          <div className="analysis-footer">
            <AnalyzeButton loading={analyzing} onClick={handleAnalyze} text="إعادة التحليل" />
          </div>
        </div>
      )}
    </div>
  );
}
