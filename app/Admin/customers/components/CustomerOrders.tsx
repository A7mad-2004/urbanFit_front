import Link from "next/link";

// جدول طلبات العميل
interface CustomerOrdersProps {
  orders: {
    id: number;
    status: string;
    total_amount: number;
    total_quantity: number;
    created_at: string | null;
  }[];
}

export default function CustomerOrders({ orders }: CustomerOrdersProps) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>المبلغ</th>
            <th>عدد المنتجات</th>
            <th>الحالة</th>
            <th>التاريخ</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>
                  {order.total_amount.toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل
                </td>
                <td>{order.total_quantity}</td>
                <td>
                  <span className={`status ${order.status}`}>{order.status.replace("_", " ")}</span>
                </td>
                <td>{order.created_at?.slice(0, 10) ?? "—"}</td>
                <td>
                  <Link href={`/Admin/AdminOrders/${order.id}`} className="btn-view">
                    <i className="fas fa-eye"></i> عرض
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="table-empty">
                لا توجد طلبات مقبولة لهذا العميل
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
