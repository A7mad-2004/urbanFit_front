"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Inter } from "next/font/google";
import AnalyzeStart from "../components/AnalyzeStart";
import AnalyzeButton from "../components/AnalyzeButton";
import ForecastCard from "./components/ForecastCard";
import MethodCard from "./components/MethodCard";
import NotEnoughData from "./components/NotEnoughData";
import "./forecast.css";

// نفس خط صفحات Blade
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

interface Forecast {
  weighted_average: number;
  growth_based: number;
  forecast: number;
  avg_growth_rate: string; // "12.5%"
}

export default function SalesForecastPage() {
  const router = useRouter();
  const [forecast, setForecast] = useState<Forecast | null>(null);
  const [message, setMessage] = useState(""); // لما ما في بيانات كفاية
  const [done, setDone] = useState(false); // خلص التحليل؟
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // التحليل بيبلش لما الأدمن يضغط الزر
  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    try {
      // بنستنى ثانية ونص على الأقل عشان تبين حركة التحليل
      const [res] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin/sales-forecast`, {
          withCredentials: true,
        }),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
      const data = res.data.data;
      // الباك بيرجع message بدل الأرقام إذا في أقل من 3 شهور
      setMessage(data.message || "");
      setForecast(data.message ? null : data);
      setDone(true);
    } catch (error: any) {
      console.error("خطأ في تحليل المبيعات", error);
      if (error.response?.status === 401) {
        router.push("/login");
        return;
      }
      setError(error.response?.data?.message || "تعذر تحليل المبيعات");
      setDone(false); // بنرجع لكرت البداية وفيه الخطأ
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`uf-forecast ${inter.className}`}>
      {!done ? (
        <AnalyzeStart
          icon="fa-chart-line"
          title="توقع مبيعات الشهر"
          text="بنحلل مبيعات الطلبات المقبولة بالشهور اللي فاتت، وبنتوقع قديش رح تبيع هالشهر."
          buttonText="حلّل المبيعات"
          loading={loading}
          error={error}
          onAnalyze={handleAnalyze}
        />
      ) : (
        <div className="forecast-result">
          {message || !forecast ? (
            <NotEnoughData />
          ) : (
            <div className="forecast-grid">
              <ForecastCard value={forecast.forecast} growthRate={forecast.avg_growth_rate} />
              <MethodCard
                label="حسب المتوسط اخر 3 شهور"
                value={forecast.weighted_average}
                note="متوسط مبيعات آخر 3 شهور، والشهر الأحدث إله وزن أكبر"
              />
              <MethodCard
                label="حسب معدل النمو"
                value={forecast.growth_based}
                note={`مبيعات آخر شهر مع متوسط النمو الشهري (${forecast.avg_growth_rate})`}
              />
            </div>
          )}

          <div className="forecast-footer">
            {forecast && (
              <p className="forecast-note">
                <i className="fas fa-info-circle"></i>
                التوقع محسوب من الطلبات المقبولة بالشهور الكاملة اللي فاتت، وهو متوسط الطريقتين.
              </p>
            )}
            <AnalyzeButton loading={loading} onClick={handleAnalyze} text="إعادة التحليل" />
          </div>
        </div>
      )}
    </div>
  );
}
