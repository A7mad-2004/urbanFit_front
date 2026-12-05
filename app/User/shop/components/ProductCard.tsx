import Link from "next/link";

// شكل المنتج (حسب ما يرجعه الباك إند)
interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    size: string | null;
    quantity: number;
    is_featured: boolean;
    image_url: string | null;
    category: { id: number; name: string } | null;
  };
  index: number; // ترتيب الكرت (للأنيميشن)
}

export default function ProductCard({ product, index }: ProductCardProps) {
  return (
    <article className="product-card" style={{ animationDelay: `${(index % 3) * 100}ms` }}>
      <div className="product-image">
        {product.quantity <= 0 ? (
          <span className="product-badge sale">نفذ من المخزون</span>
        ) : (
          product.is_featured && (
            <span className="product-badge">
              <i className="fas fa-star"></i>
            </span>
          )
        )}

        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <i className="fas fa-image" aria-hidden="true"></i>
        )}
      </div>

      <div className="product-info">
        {product.category && (
          <div className="product-category">{product.category.name}</div>
        )}
        <h4>{product.name}</h4>
        <div className="product-price">{Number(product.price).toFixed(2)} شيكل</div>
        {product.size && <div className="product-size">المقاس: {product.size}</div>}
        <br />
        <Link className="btn-cart" href={`/User/product/${product.id}`}>
          تفاصيل
        </Link>
      </div>
    </article>
  );
}
