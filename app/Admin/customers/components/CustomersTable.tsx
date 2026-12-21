import CustomerRow from "./CustomerRow";

// جدول العملاء
interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  orders_count: number;
  items_count: number;
  total_spent: number;
  created_at: string | null;
}

interface CustomersTableProps {
  customers: Customer[];
}

export default function CustomersTable({ customers }: CustomersTableProps) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>الاسم</th>
            <th>البريد الإلكتروني</th>
            <th>الهاتف</th>
            <th>الطلبات المقبولة</th>
            <th>المنتجات المشتراة</th>
            <th>إجمالي المشتريات</th>
            <th>تاريخ التسجيل</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {customers.length > 0 ? (
            customers.map((customer) => <CustomerRow key={customer.id} customer={customer} />)
          ) : (
            <tr>
              <td colSpan={8} className="table-empty">
                لا يوجد عملاء مطابقون
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
