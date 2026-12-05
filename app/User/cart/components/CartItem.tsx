import Link from "next/link";

interface CartItemProps {
  item: {
    id: number;
    quantity: number;
    size: string;
    product: {
      id: number;
      name: string;
      price: number;
      image_url: string | null; // رابط كامل جاهز من الباك إند
    };
  };
  onRemove: (itemId: number) => void;
}

export default function CartItem({ item, onRemove }: CartItemProps) {
  return (
    <div className="cart-item-card">
      {/* أزرار التعديل والحذف */}
      <Link href={`/User/cart/${item.id}/edit`} className="btn-edit">
        <i className="fas fa-edit"></i>
      </Link>
      <button className="btn-remove" onClick={() => onRemove(item.id)}>
        <i className="fas fa-trash-alt"></i>
      </button>

      {/* الصورة */}
      <div className="item-image">
        {item.product.image_url ? (
          <img src={item.product.image_url} alt={item.product.name} />
        ) : (
          <i className="fas fa-image"></i>
        )}
      </div>

      {/* التفاصيل */}
      <div className="item-details">
        <h4><Link href={`/User/product/${item.product.id}`}>{item.product.name}</Link></h4>
        <div className="item-price">{item.product.price} شيكل</div>
        <div className="item-meta">
          {item.size && <span className="size-badge">المقاس: {item.size}</span>}
          <span className="size-badge">الكمية: {item.quantity}</span>
        </div>
        <div className="item-total">
          <span>الإجمالي:</span>
          <strong>{item.product.price * item.quantity} شيكل</strong>
        </div>
      </div>
    </div>
  );
}