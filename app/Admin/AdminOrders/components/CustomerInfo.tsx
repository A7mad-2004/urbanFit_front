// كرت بيانات العميل
interface CustomerInfoProps {
  user: { name: string; email: string; phone: string | null } | null;
  address: string | null;
}

export default function CustomerInfo({ user, address }: CustomerInfoProps) {
  return (
    <div className="orders-card">
      <h3 className="card-title">بيانات العميل</h3>
      <dl className="info-list">
        <div>
          <dt>الاسم</dt>
          <dd>{user?.name ?? "غير معروف"}</dd>
        </div>
        <div>
          <dt>البريد الإلكتروني</dt>
          <dd>{user?.email ?? "غير متوفر"}</dd>
        </div>
        <div>
          <dt>الهاتف</dt>
          <dd dir="ltr">{user?.phone || "غير متوفر"}</dd>
        </div>
        <div>
          <dt>عنوان الشحن</dt>
          <dd>{address || "غير محدد"}</dd>
        </div>
      </dl>
    </div>
  );
}
