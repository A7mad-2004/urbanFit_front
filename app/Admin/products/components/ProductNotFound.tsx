import Link from "next/link";

// لما رقم المنتج بالرابط ما يكون موجود
export default function ProductNotFound() {
  return (
    <div className="empty-state">
      <i className="fas fa-box-open"></i>
      <h3>المنتج غير موجود</h3>
      <p>ممكن يكون انحذف أو الرابط غلط</p>
      <Link href="/Admin/products" className="btn-add">
        العودة للمنتجات
      </Link>
    </div>
  );
}
