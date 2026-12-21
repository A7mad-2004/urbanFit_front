import Link from "next/link";

// تفاصيل المنتج (حسب ما يرجعه productController@show)
interface ProductDetailsProps {
  product: {
    id: number;
    name: string;
    description: string;
    status: string; // active / inactive
    price: number;
    size: string | null;
    quantity: number;
    image_url: string | null;
    created_at: string | null;
    is_featured: boolean;
    category: { id: number; name: string } | null;
  };
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  // صفوف المعلومات: العنوان والقيمة
  const rows = [
    { label: "التصنيف", value: product.category?.name ?? "—" },
    { label: "المقاس", value: product.size || "—" },
    { label: "الكمية", value: product.quantity > 0 ? product.quantity : "نفذت الكمية" },
    { label: "منتج موصى به", value: product.is_featured ? "نعم" : "لا" },
    { label: "تاريخ الإضافة", value: product.created_at?.slice(0, 10) ?? "—" },
  ];

  return (
    <div className="product-details">
      <div className="details-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} />
        ) : (
          <i className="fas fa-image"></i>
        )}
      </div>

      <div className="details-info">
        <div className="details-title">
          <h2>{product.name}</h2>
          <span className={`product-status ${product.status}`}>
            {product.status === "active" ? "متاح" : "غير متاح"}
          </span>
        </div>
        <p className="details-price">{product.price.toFixed(2)} شيكل</p>
        <p className="details-description">{product.description}</p>

        <dl className="details-list">
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="form-actions">
          <Link href={`/Admin/products/${product.id}/edit`} className="btn-submit">
            <i className="fas fa-edit"></i> تعديل المنتج
          </Link>
          <Link href="/Admin/products" className="btn-cancel">
            العودة للمنتجات
          </Link>
        </div>
      </div>
    </div>
  );
}
