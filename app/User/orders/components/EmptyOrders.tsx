import Link from "next/link";

interface EmptyOrdersProps {
  filtered: boolean; // true إذا في فلتر حالة شغال
  onShowAll: () => void;
}

export default function EmptyOrders({ filtered, onShowAll }: EmptyOrdersProps) {
  return (
    <div className="empty-orders">
      <div className="empty-icon">
        <i className="fas fa-shopping-bag"></i>
      </div>

      {filtered ? (
        <>
          <h2>لا توجد طلبات بهذه الحالة</h2>
          <p>جرّب اختيار حالة أخرى من الأعلى</p>
          <button className="btn-primary" onClick={onShowAll}>
            <i className="fas fa-arrow-rotate-right"></i> عرض كل الطلبات
          </button>
        </>
      ) : (
        <>
          <h2>لا توجد طلبات</h2>
          <p>لم تقم بأي طلب بعد، ابدأ التسوق الآن</p>
          <Link href="/User/landing" className="btn-primary">
            <i className="fas fa-store"></i> تسوق الآن
          </Link>
        </>
      )}
    </div>
  );
}
