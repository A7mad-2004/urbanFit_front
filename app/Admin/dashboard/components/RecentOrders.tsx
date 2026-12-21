import Link from "next/link";
import OrderRow from "./OrderRow";

// كرت آخر الطلبات (آخر 10 من الباك إند)
interface Order {
  id: number;
  total_amount: number | string;
  status: string;
  created_at: string | null;
  user: { id: number; name: string } | null;
}

interface RecentOrdersProps {
  orders: Order[];
}

export default function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <div className="recent-orders">
      <div className="section-header">
        <h3>آخر الطلبات</h3>
        <Link href="/Admin/AdminOrders" className="view-all">
          عرض الكل <i className="fas fa-arrow-left"></i>
        </Link>
      </div>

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
              orders.map((order) => <OrderRow key={order.id} order={order} />)
            ) : (
              <tr>
                <td colSpan={6} className="table-empty">
                  لا توجد طلبات بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
