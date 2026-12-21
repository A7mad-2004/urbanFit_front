import { FormEvent } from "react";
import Link from "next/link";
import FormField from "../../components/FormField";
import ImageUpload from "../../components/ImageUpload";

// فورم التصنيف: نفسه للإضافة (بدون category) وللتعديل (مع category)
interface CategoryFormProps {
  category?: { name: string; image_url: string | null };
  errors: Record<string, string[]>; // أخطاء التحقق من الباك إند
  saving: boolean;
  submitText: string;
  onSubmit: (data: FormData) => void;
}

export default function CategoryForm({
  category,
  errors,
  saving,
  submitText,
  onSubmit,
}: CategoryFormProps) {
  // أسماء الحقول (name) هي نفسها اللي بيستناها الباك إند
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(new FormData(e.currentTarget));
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="اسم التصنيف" required fullWidth error={errors.name}>
          <input
            type="text"
            name="name"
            defaultValue={category?.name}
            placeholder="أدخل اسم التصنيف"
            maxLength={255}
            required
          />
        </FormField>

        <div className="form-group full-width">
          <span className="label-text">صورة التصنيف</span>
          <ImageUpload name="image" currentImage={category?.image_url} />
          {errors.image && <div className="field-error">{errors.image[0]}</div>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit" disabled={saving}>
          <i className="fas fa-save"></i> {saving ? "جاري الحفظ..." : submitText}
        </button>
        <Link href="/Admin/categories" className="btn-cancel">
          إلغاء
        </Link>
      </div>
    </form>
  );
}
