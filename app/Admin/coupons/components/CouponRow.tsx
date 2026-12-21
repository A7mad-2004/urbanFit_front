import Link from "next/link";

// سطر كوبون واحد بالجدول
interface CouponRowProps {
  coupon: {
    id: number;
    code: string;
    discount_amount: number;
    limited_order: number; // بينقص مع كل استخدام
    used_count: number;
  };
  deleting: boolean;
  onDelete: (id: number) => void;
}

export default function CouponRow({ coupon, deleting, onDelete }: CouponRowProps) {
  const active = coupon.limited_order > 0; // خلصت الاستخدامات = منتهي

  return (
    <tr>
      <td>
        <strong>{coupon.code}</strong>
      </td>
      <td>{coupon.discount_amount}%</td>
      <td>{coupon.limited_order}</td>
      <td>{coupon.used_count}</td>
      <td>
        <span className={`status ${active ? "active" : "ended"}`}>{active ? "فعال" : "منتهي"}</span>
      </td>
      <td>
        <div className="row-actions">
          <Link href={`/Admin/coupons/${coupon.id}/edit`} className="btn-edit">
            <i className="fas fa-edit"></i> تعديل
          </Link>
          <button className="btn-delete" onClick={() => onDelete(coupon.id)} disabled={deleting}>
            <i className="fas fa-trash"></i> {deleting ? "جاري الحذف..." : "حذف"}
          </button>
        </div>
      </td>
    </tr>
  );
}
