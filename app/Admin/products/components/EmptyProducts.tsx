// لما ما يكون في منتجات (أو الفلتر ما لقى إشي)
interface EmptyProductsProps {
  filtered: boolean;
}

export default function EmptyProducts({ filtered }: EmptyProductsProps) {
  return (
    <div className="empty-state">
      <i className="fas fa-box-open"></i>
      <h3>{filtered ? "لا توجد منتجات مطابقة" : "لا توجد منتجات"}</h3>
      <p>{filtered ? "جرّب تغيّر كلمة البحث أو الفلاتر" : "أضف منتجك الأول الآن"}</p>
    </div>
  );
}
