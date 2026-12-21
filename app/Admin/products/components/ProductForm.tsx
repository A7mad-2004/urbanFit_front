import { FormEvent } from "react";
import Link from "next/link";
import FormField from "../../components/FormField";
import ImageUpload from "../../components/ImageUpload";

// فورم المنتج: نفسه للإضافة (بدون product) وللتعديل (مع product)
interface ProductFormProps {
  product?: {
    name: string;
    description: string;
    price: number;
    size: string | null;
    quantity: number;
    category_id: number;
    is_featured: boolean;
    image_url: string | null;
  };
  categories: { id: number; name: string }[];
  errors: Record<string, string[]>; // أخطاء التحقق من الباك إند
  saving: boolean;
  submitText: string;
  onSubmit: (data: FormData) => void;
}

export default function ProductForm({
  product,
  categories,
  errors,
  saving,
  submitText,
  onSubmit,
}: ProductFormProps) {
  // أسماء الحقول (name) هي نفسها اللي بيستناها الباك إند
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(new FormData(e.currentTarget));
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <FormField label="اسم المنتج" required error={errors.name}>
          <input
            type="text"
            name="name"
            defaultValue={product?.name}
            placeholder="أدخل اسم المنتج"
            maxLength={255}
            required
          />
        </FormField>

        {/* الباك إند بيقبل السعر رقم صحيح بس */}
        <FormField label="السعر (شيكل)" required error={errors.price}>
          <input
            type="number"
            name="price"
            defaultValue={product?.price}
            placeholder="0"
            min={0}
            max={999999}
            step={1}
            required
          />
        </FormField>

        <FormField label="التصنيف" required error={errors.category_id}>
          <select
            name="category_id"
            className="filter-select"
            defaultValue={product?.category_id ?? ""}
            required
          >
            <option value="">اختر تصنيف</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="الكمية" required error={errors.quantity}>
          <input
            type="number"
            name="quantity"
            defaultValue={product?.quantity}
            placeholder="0"
            min={0}
            step={1}
            required
          />
        </FormField>

        {/* المقاسات مفصولة بفاصلة، لأن صفحة المنتج عند الزبون بتقسمها عليها */}
        <FormField label="المقاس" error={errors.size}>
          <input
            type="text"
            name="size"
            defaultValue={product?.size ?? ""}
            placeholder="مثال: S,M,L أو 40,41,42"
            maxLength={50}
          />
        </FormField>

        <FormField label="منتج موصى به" error={errors.is_featured}>
          <span className="toggle">
            <input
              type="checkbox"
              name="is_featured"
              value="1"
              defaultChecked={product?.is_featured}
            />
            <span className="toggle-slider"></span>
          </span>
        </FormField>

        <FormField label="الوصف" required fullWidth error={errors.description}>
          <textarea
            name="description"
            rows={5}
            defaultValue={product?.description}
            placeholder="أدخل وصف المنتج..."
            required
          ></textarea>
        </FormField>

        <div className="form-group full-width">
          <span className="label-text">
            صورة المنتج {!product && <span className="required">*</span>}
          </span>
          <ImageUpload
            name="image_path"
            currentImage={product?.image_url}
            required={!product}
          />
          {errors.image_path && <div className="field-error">{errors.image_path[0]}</div>}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit" disabled={saving}>
          <i className="fas fa-save"></i> {saving ? "جاري الحفظ..." : submitText}
        </button>
        <Link href="/Admin/products" className="btn-cancel">
          إلغاء
        </Link>
      </div>
    </form>
  );
}
