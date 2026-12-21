// الكرت الكبير: التوقع النهائي لمبيعات هالشهر + نسبة النمو
interface ForecastCardProps {
  value: number;
  growthRate: string; // "12.5%" أو "-5%"
}

export default function ForecastCard({ value, growthRate }: ForecastCardProps) {
  // الباك بيتوقع الشهر اللي بعد آخر شهر كامل، يعني الشهر الحالي
  const month = new Date().toLocaleDateString("ar-u-nu-latn", { month: "long", year: "numeric" });
  const rate = parseFloat(growthRate); // "-5%" → -5

  // السهم والكلمة مع اللون عشان ما يعتمد على اللون لحاله
  const growth =
    rate > 0
      ? { type: "up", icon: "fa-arrow-up", text: `نمو ${rate}% شهرياً` }
      : rate < 0
        ? { type: "down", icon: "fa-arrow-down", text: `تراجع ${Math.abs(rate)}% شهرياً` }
        : { type: "flat", icon: "fa-minus", text: "المبيعات ثابتة" };

  return (
    <div className="forecast-card main">
      <p>توقع مبيعات {month}</p>
      <h3>
        {value.toLocaleString("en-US", { minimumFractionDigits: 2 })} <small>شيكل</small>
      </h3>
      <span className={`growth-badge ${growth.type}`}>
        <i className={`fas ${growth.icon}`}></i>
        {growth.text}
      </span>
    </div>
  );
}
