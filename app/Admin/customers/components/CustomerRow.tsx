import Link from "next/link";

// سطر عميل واحد بالجدول
interface CustomerRowProps {
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    orders_count: number;
    items_count: number;
    total_spent: number;
    created_at: string | null;
  };
}

export default function CustomerRow({ customer }: CustomerRowProps) {
  return (
    <tr>
      <td>{customer.name}</td>
      <td>{customer.email}</td>
      <td>{customer.phone || "غير متوفر"}</td>
      <td>{customer.orders_count}</td>
      <td>{customer.items_count}</td>
      <td>{customer.total_spent.toLocaleString("en-US", { minimumFractionDigits: 2 })} شيكل</td>
      <td>{customer.created_at?.slice(0, 10) ?? "—"}</td>
      <td>
        <Link href={`/Admin/customers/${customer.id}`} className="btn-view">
          <i className="fas fa-eye"></i> عرض
        </Link>
      </td>
    </tr>
  );
}
