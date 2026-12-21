// معلومات المنتج: التصنيف، الاسم، السعر، المخزون، الوصف
interface ProductInfoProps {
  product: {
    name: string;
    description: string | null;
    price: number;
    quantity: number;
    category: { id: number; name: string } | null;
  };
}

export default function ProductInfo({ product }: ProductInfoProps) {
  return (
    <>
      <div className="product-category-badge">
        <i className="fas fa-tag"></i> {product.category?.name ?? "بدون تصنيف"}
      </div>

      <h1>{product.name}</h1>

      {/* السعر */}
      <div className="product-price-detail">
        <span className="new">
          {product.price ? `${Number(product.price).toFixed(2)} شيكل` : "السعر غير متوفر"}
        </span>
      </div>

      {/* المخزون */}
      <div className="product-stock">
        {product.quantity > 0 ? (
          <>
            <span className="in-stock">
              <i className="fas fa-check-circle"></i> متوفر
            </span>
            {product.quantity <= 5 ? (
              <span className="stock-warning">تبقى {product.quantity} قطعة فقط!</span>
            ) : (
              <span className="stock-count">{product.quantity} قطعة متبقية</span>
            )}
          </>
        ) : (
          <span className="out-of-stock">
            <i className="fas fa-times-circle"></i> غير متوفر
          </span>
        )}
      </div>

      {/* الوصف */}
      <div className="product-description">
        <h3>الوصف</h3>
        <p>{product.description || "لا يوجد وصف لهذا المنتج"}</p>
      </div>
    </>
  );
}
