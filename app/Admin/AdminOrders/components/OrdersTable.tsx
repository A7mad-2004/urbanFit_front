import OrderRow from "./OrderRow";

// جدول الطلبات
interface Order {
  id: number;
  status: string;
  total_amount: number;
  created_at: string | null;
  user: { id: number; name: string } | null;
}

interface OrdersTableProps {
  orders: Order[];
  updatingId: number | null;
  onReturn: (orderId: number) => void;
}

export default function OrdersTable({ orders, updatingId, onReturn }: OrdersTableProps) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>رقم الطلب</th>
            <th>العميل</th>
            <th>المبلغ</th>
            <th>الحالة</th>
            <th>التاريخ</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                updating={updatingId === order.id}
                onReturn={onReturn}
              />
            ))
          ) : (
            <tr>
              <td colSpan={6} className="table-empty">
                لا توجد طلبات مطابقة
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
