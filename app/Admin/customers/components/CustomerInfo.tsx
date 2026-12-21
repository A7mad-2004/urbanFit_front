// بيانات العميل + ملخص مشترياته (كرتين جنب بعض)
interface CustomerInfoProps {
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    orders_count: number;
    items_count: number;
    total_spent: number;
    created_at: string | null;
  };
}

export default function CustomerInfo({ customer }: CustomerInfoProps) {
  const total = customer.total_spent.toLocaleString("en-US", { minimumFractionDigits: 2 });

  // كل كرت: عنوان وسطور (اسم وقيمة)
  const cards = [
    {
      title: "بيانات العميل",
      rows: [
        { label: "الاسم", value: customer.name },
        { label: "البريد الإلكتروني", value: customer.email },
        { label: "الهاتف", value: customer.phone || "غير متوفر" },
        { label: "تاريخ التسجيل", value: customer.created_at?.slice(0, 10) ?? "—" },
      ],
    },
    {
      title: "ملخص المشتريات",
      rows: [
        { label: "عدد الطلبات المقبولة", value: customer.orders_count },
        { label: "عدد المنتجات المشتراة", value: customer.items_count },
        { label: "إجمالي المشتريات", value: `${total} شيكل` },
      ],
    },
  ];

  return (
    <div className="order-info">
      {cards.map((card) => (
        <div className="orders-card" key={card.title}>
          <h3 className="card-title">{card.title}</h3>
          <dl className="info-list">
            {card.rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
