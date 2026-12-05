import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="empty-cart">
      <div className="empty-cart-icon">
        <i className="fas fa-shopping-bag"></i>
      </div>
      <h2>سلة التسوق فارغة</h2>
      <p>يبدو أنك لم تضف أي منتجات إلى سلة التسوق بعد</p>
      <Link href="/User/landing" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block', padding: '12px 30px', background: '#D97757', color: '#fff', borderRadius: '10px', textDecoration: 'none' }}>
        <i className="fas fa-store"></i> تسوق الآن
      </Link>
    </div>
  );
}