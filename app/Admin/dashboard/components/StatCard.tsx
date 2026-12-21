import StatDetails from "./StatDetails";
import TrendLine from "./TrendLine";

// كرت إحصائية واحد: عنوان + رقم + تفاصيل صغيرة تحته
interface StatCardProps {
  label: string;
  value: string | number;
  unit?: string; // العملة، بتطلع صغيرة جنب الرقم
  main?: boolean; // الكرت الرئيسي: بياخد النص، ورقمه أكبر، وتحته خط الصعود
  details?: { label: string; value: number; color: string }[];
}

export default function StatCard({ label, value, unit, main, details }: StatCardProps) {
  return (
    <div className={`stat-card ${main ? "main" : ""}`}>
      <p>{label}</p>
      <h3>
        {value} {unit && <small>{unit}</small>}
      </h3>
      {details && details.length > 0 && <StatDetails items={details} />}
      {main && <TrendLine />}
    </div>
  );
}
