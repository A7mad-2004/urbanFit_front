// السطر الصغير تحت الرقم: نقطة + عدد + وصف (مثلاً: ● 3 قيد المراجعة)
interface StatDetailsProps {
  items: { label: string; value: number; color: string }[];
}

export default function StatDetails({ items }: StatDetailsProps) {
  return (
    <ul className="stat-details">
      {items.map((item) => (
        <li key={item.label}>
          <span className="dot" style={{ background: item.color }}></span>
          <strong>{item.value}</strong> {item.label}
        </li>
      ))}
    </ul>
  );
}
