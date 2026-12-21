import Link from "next/link";

// شكل الطلب (حسب ما يرجعه الباك إند)
interface OrderCardProps {
  order: {
    id: number;
    status: string;
    total_amount: number;
    created_at: string | null; // في طلبات قديمة بالداتابيز بدون تاريخ
    items_count: number;
    total_quantity: number;
    items: {
      id: number;
      product: {
        id: number;
        name: string;
        image_url: string | null;
      } | null;
    }[];
  };
  index: number; // ترتيب الكرت (للأنيميشن)
  cancelling: boolean;
  onCancel: (orderId: number) => void;
}

export default function OrderCard({ order, index, cancelling, onCancel }: OrderCardProps) {
  return (
    <div className="order-card" style={{ animationDelay: `${index * 50}ms` }}>
      {/* ── رقم الطلب والتاريخ والحالة ── */}
      <div className="order-header">
        <div className="order-info">
          <span className="order-number"> رقم الطلب : ({order.id})</span>
          <span className="order-date">
            <i className="fas fa-calendar-alt"></i>
            {order.created_at?.slice(0, 10) ?? "—"}
          </span>
        </div>

        {order.status === "قيد_المراجعة" ? (
          <span className="order-status status-pending">قيد المراجعة</span>
        ) : order.status === "مقبول" ? (
          <span className="order-status status-delivered">مقبول</span>
        ) : (
          <span className="order-status status-cancelled">{order.status}</span>
        )}
      </div>

      {/* ── صور المنتجات والإجمالي ── */}
      <div className="order-body">
        <div className="order-items-preview">
          {order.items.slice(0, 3).map((item) => (
            <div key={item.id} className="order-item-preview">
              {item.product?.image_url ? (
                <img src={item.product.image_url} alt={item.product.name} />
              ) : (
                <i className="fas fa-image"></i>
              )}
            </div>
          ))}
          {order.items.length > 3 && (
            <div className="order-item-more">+{order.items.length - 3}</div>
          )}
        </div>

        <div className="order-details">
          <div className="order-total">
            <span>الإجمالي</span>
            <strong>{order.total_amount.toFixed(2)} شيكل</strong>
          </div>
          <div className="order-items-count">
            <i className="fas fa-box"></i>
            {order.items_count} منتج
          </div>
          <div className="order-items-count">
            <i className="fas fa-box"></i>
            {order.total_quantity} الكمية
          </div>
        </div>
      </div>

      {/* ── الأزرار ── */}
      <div className="order-footer">
        <Link href={`/User/orders/${order.id}`} className="btn-view">
          <i className="fas fa-eye"></i> عرض التفاصيل
        </Link>

        {/* الإلغاء مسموح بس إذا الطلب لسا قيد المراجعة */}
        {order.status === "قيد_المراجعة" && (
          <button
            className="btn-cancel-order"
            onClick={() => onCancel(order.id)}
            disabled={cancelling}
          >
            <i className="fas fa-times"></i>{" "}
            {cancelling ? "جاري الإلغاء..." : "إلغاء الطلب"}
          </button>
        )}
      </div>
    </div>
  );
}
