// كرت ملخص الطلب + أزرار القبول والرفض
interface OrderSummaryProps {
  order: {
    id: number;
    status: string;
    payment_method: string;
    created_at: string | null;
  };
  saving: boolean;
  onStatus: (status: string) => void;
}

export default function OrderSummary({ order, saving, onStatus }: OrderSummaryProps) {
  // sv-SE بيعطي التاريخ بشكل 2026-12-07 09:13
  const date = order.created_at
    ? new Date(order.created_at).toLocaleString("sv-SE", { dateStyle: "short", timeStyle: "short" })
    : "—";

  return (
    <div className="orders-card">
      <h3 className="card-title">ملخص الطلب</h3>
      <dl className="info-list">
        <div>
          <dt>رقم الطلب</dt>
          <dd>#{order.id}</dd>
        </div>
        <div>
          <dt>الحالة</dt>
          <dd>
            <span className={`status ${order.status}`}>{order.status.replace("_", " ")}</span>
          </dd>
        </div>
        <div>
          <dt>طريقة الدفع</dt>
          <dd>{order.payment_method}</dd>
        </div>
        <div>
          <dt>تاريخ الطلب</dt>
          <dd dir="ltr">{date}</dd>
        </div>
      </dl>

      {/* القبول والرفض بس للطلبات اللي لسا قيد المراجعة */}
      {order.status === "قيد_المراجعة" && (
        <div className="order-actions">
          <button className="btn-accept" onClick={() => onStatus("مقبول")} disabled={saving}>
            <i className="fas fa-check"></i> {saving ? "جاري الحفظ..." : "قبول الطلب"}
          </button>
          <button className="btn-reject" onClick={() => onStatus("مرفوض")} disabled={saving}>
            <i className="fas fa-xmark"></i> رفض الطلب
          </button>
        </div>
      )}
    </div>
  );
}
