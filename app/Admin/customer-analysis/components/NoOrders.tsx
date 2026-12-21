// لما ما في ولا طلب مقبول نحلل منه
export default function NoOrders() {
  return (
    <div className="analysis-empty">
      <i className="fas fa-users-viewfinder"></i>
      <h3>ما في طلبات مقبولة للتحليل</h3>
      <p>التحليل بيعتمد على الطلبات المقبولة، فلما تقبل طلبات بتقدر تحلل العملاء.</p>
    </div>
  );
}
