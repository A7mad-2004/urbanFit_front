// كرت صغير لطريقة من طريقتين الحساب
interface MethodCardProps {
  label: string;
  value: number;
  note: string; // شرح الطريقة
}

export default function MethodCard({ label, value, note }: MethodCardProps) {
  return (
    <div className="forecast-card">
      <p>{label}</p>
      <h3>
        {value.toLocaleString("en-US", { minimumFractionDigits: 2 })} <small>شيكل</small>
      </h3>
      <span className="method-note">{note}</span>
    </div>
  );
}
