import Link from "next/link";

// كرت منتج واحد (حسب ما يرجعه productController@index)
interface ProductCardProps {
  product: {
    id: number;
    name: string;
    status: string; // active / inactive
    price: number;
    size: string | null;
    quantity: number;
    image_url: string | null;
  };
  deleting: boolean;
  onDelete: (productId: number) => void;
}

export default function ProductCard({ product, deleting, onDelete }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link href={`/Admin/products/${product.id}`} className="product-image">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <i className="fas fa-image"></i>
        )}
        <span className={`product-status ${product.status}`}>
          {product.status === "active" ? "متاح" : "غير متاح"}
        </span>
      </Link>

      <div className="product-info">
        <h4>
          <Link href={`/Admin/products/${product.id}`}>{product.name}</Link>
        </h4>
        <p className="product-price">{product.price.toFixed(2)} شيكل</p>
        {product.size && <p className="product-meta">المقاس: {product.size}</p>}
        {product.quantity > 0 ? (
          <p className="product-meta">الكمية: {product.quantity}</p>
        ) : (
          <p className="product-meta out">نفذت الكمية</p>
        )}

        <div className="product-actions">
          <Link href={`/Admin/products/${product.id}/edit`} className="btn-edit">
            <i className="fas fa-edit"></i> تعديل
          </Link>
          <button className="btn-delete" onClick={() => onDelete(product.id)} disabled={deleting}>
            <i className="fas fa-trash"></i> {deleting ? "جاري الحذف..." : "حذف"}
          </button>
        </div>
      </div>
    </article>
  );
}
