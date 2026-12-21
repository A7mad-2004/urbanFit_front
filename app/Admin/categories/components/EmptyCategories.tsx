// لما ما يكون في تصنيفات (أو البحث ما لقى إشي)
interface EmptyCategoriesProps {
  filtered: boolean;
}

export default function EmptyCategories({ filtered }: EmptyCategoriesProps) {
  return (
    <div className="empty-state">
      <i className="fas fa-tags"></i>
      <h3>{filtered ? "لا توجد تصنيفات مطابقة" : "لا توجد تصنيفات"}</h3>
      <p>{filtered ? "جرّب كلمة بحث تانية" : "أضف تصنيفك الأول الآن"}</p>
    </div>
  );
}
