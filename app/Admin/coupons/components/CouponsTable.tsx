import CouponRow from "./CouponRow";

// جدول الكوبونات
interface Coupon {
  id: number;
  code: string;
  discount_amount: number;
  limited_order: number;
  used_count: number;
}

interface CouponsTableProps {
  coupons: Coupon[];
  deletingId: number | null;
  onDelete: (id: number) => void;
}

export default function CouponsTable({ coupons, deletingId, onDelete }: CouponsTableProps) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>الكود</th>
            <th>نسبة الخصم</th>
            <th>الاستخدامات المتبقية</th>
            <th>مرات الاستخدام</th>
            <th>الحالة</th>
            <th>إجراءات</th>
          </tr>
        </thead>
        <tbody>
          {coupons.length > 0 ? (
            coupons.map((coupon) => (
              <CouponRow
                key={coupon.id}
                coupon={coupon}
                deleting={deletingId === coupon.id}
                onDelete={onDelete}
              />
            ))
          ) : (
            <tr>
              <td colSpan={6} className="table-empty">
                لا توجد كوبونات مطابقة
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
