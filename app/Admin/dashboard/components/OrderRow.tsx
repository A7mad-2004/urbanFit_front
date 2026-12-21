import Link from "next/link";

// سطر طلب واحد بالجدول
interface OrderRowProps {
  order: {
    id: number;
    total_amount: number | string; // لارافيل بيرجع الـ decimal كنص "270.00"
    status: string;
    created_at: string | null; // ممكن يكون فاضي بالطلبات اللي انضافت يدوي
    user: { id: number; name: string } | null;
  };
}

export default function OrderRow({ order }: OrderRowProps) {
  return (
    <tr>
      <td>#{order.id}</td>
      <td>{order.user?.name ?? "غير معروف"}</td>
      <td>
        {Number(order.total_amount).toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل
      </td>
      <td>
        {/* الكلاس نفس قيمة الحالة بالداتابيز، والنص بدون الشرطة: قيد_المراجعة → قيد المراجعة */}
        <span className={`status ${order.status}`}>{order.status.replace("_", " ")}</span>
      </td>
      <td>{order.created_at?.slice(0, 10) ?? "—"}</td>
      <td>
        <Link href={`/Admin/AdminOrders/${order.id}`} className="btn-view">
          <i className="fas fa-eye"></i> عرض
        </Link>
      </td>
    </tr>
  );
}
