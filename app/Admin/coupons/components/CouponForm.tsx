import { FormEvent } from "react";
import Link from "next/link";
import FormField from "../../components/FormField";

// فورم الكوبون: نفسه للإضافة (بدون coupon) وللتعديل (مع coupon)
interface CouponFormProps {
  coupon?: { code: string; discount_amount: number; limited_order: number };
  errors: Record<string, string[]>; // أخطاء التحقق من الباك إند
  saving: boolean;
  submitText: string;
  onSubmit: (data: FormData) => void;
}

export default function CouponForm({
  coupon,
  errors,
  saving,
  submitText,
  onSubmit,
}: CouponFormProps) {
  // أسماء الحقول (name) هي نفسها اللي بيستناها الباك إند
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(new FormData(e.currentTarget));
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="كود الكوبون" required fullWidth error={errors.code}>
          <input
            type="text"
            name="code"
            defaultValue={coupon?.code}
            placeholder="مثال: SALE20"
            maxLength={255}
            required
          />
        </FormField>

        <FormField label="نسبة الخصم (%)" required error={errors.discount_amount}>
          <input
            type="number"
            name="discount_amount"
            defaultValue={coupon?.discount_amount}
            placeholder="مثال: 20"
            min={0}
            max={100}
            step={0.01}
            required
          />
        </FormField>

        {/* الباك إند بينقص هالرقم مع كل طلب، فهو عدد المرات اللي لسا مسموحة */}
        <FormField label="الاستخدامات المتبقية" required error={errors.limited_order}>
          <input
            type="number"
            name="limited_order"
            defaultValue={coupon?.limited_order}
            placeholder="مثال: 100"
            min={0}
            step={1}
            required
          />
        </FormField>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit" disabled={saving}>
          <i className="fas fa-save"></i> {saving ? "جاري الحفظ..." : submitText}
        </button>
        <Link href="/Admin/coupons" className="btn-cancel">
          إلغاء
        </Link>
      </div>
    </form>
  );
}
