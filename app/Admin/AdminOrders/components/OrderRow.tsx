import Link from "next/link";

// سطر طلب واحد بالجدول
interface OrderRowProps {
  order: {
    id: number;
    status: string;
    total_amount: number;
    created_at: string | null; // ممكن يكون فاضي بالطلبات اللي انضافت يدوي
    user: { id: number; name: string } | null;
  };
  updating: boolean;
  onReturn: (orderId: number) => void;
}

export default function OrderRow({ order, updating, onReturn }: OrderRowProps) {
  return (
    <tr>
      <td>#{order.id}</td>
      <td>{order.user?.name ?? "غير معروف"}</td>
      <td>{order.total_amount.toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل</td>
      <td>
        {/* الكلاس نفس قيمة الحالة بالداتابيز، والنص بدون الشرطة */}
        <span className={`status ${order.status}`}>{order.status.replace("_", " ")}</span>
      </td>
      <td>{order.created_at?.slice(0, 10) ?? "—"}</td>
      <td>
        <div className="row-actions">
          <Link href={`/Admin/AdminOrders/${order.id}`} className="btn-view">
            <i className="fas fa-eye"></i> عرض
          </Link>
          {/* الإرجاع بس للطلبات المقبولة */}
          {order.status === "مقبول" && (
            <button className="btn-return" onClick={() => onReturn(order.id)} disabled={updating}>
              <i className="fas fa-rotate-left"></i> {updating ? "جاري الحفظ..." : "مرجع"}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
