// لما ما في 3 شهور كاملة فيها طلبات مقبولة
export default function NotEnoughData() {
  return (
    <div className="forecast-empty">
      <i className="fas fa-chart-line"></i>
      <h3>ما في بيانات كفاية للتوقع</h3>
      <p>لازم يكون في طلبات مقبولة بـ 3 شهور كاملة على الأقل حتى نقدر نتوقع المبيعات.</p>
    </div>
  );
}
