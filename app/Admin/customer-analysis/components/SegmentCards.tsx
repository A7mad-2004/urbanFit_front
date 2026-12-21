// كروت فئات العملاء: كل كرت فيه عدد العملاء، والضغط عليه بيفلتر الجدول
// أسماء الفئات بالباك إنجليزي، فبنترجمها هون
export const segments = [
  { value: "Champions", label: "العملاء المميزين", desc: "طلبوا قريب، وكثير، ودفعوا أكثر إشي" },
  { value: "Loyal Customers", label: "العملاء الأوفياء", desc: "بيطلبوا كثير وبشكل مستمر" },
  { value: "Potential Loyalists", label: "عملاء واعدين", desc: "طلبوا قريب، وممكن يصيروا أوفياء" },
  { value: "Regular Customers", label: "عملاء عاديين", desc: "نشاطهم متوسط" },
  { value: "At Risk", label: "معرضين للخسارة", desc: "كانوا يطلبوا كثير، وصارلهم فترة ما طلبوا" },
  { value: "Lost Customers", label: "عملاء مفقودين", desc: "صارلهم زمان ما طلبوا، وطلباتهم قليلة" },
];

interface SegmentCardsProps {
  total: number;
  counts: Record<string, number>; // { "Champions": 2, "Lost Customers": 1 }
  active: string; // الفئة المختارة ("" = الكل)
  onSelect: (segment: string) => void;
}

export default function SegmentCards({ total, counts, active, onSelect }: SegmentCardsProps) {
  return (
    <div className="segment-grid">
      <button className={`segment-card all ${active === "" ? "active" : ""}`} onClick={() => onSelect("")}>
        <p>كل العملاء اللي انحللوا</p>
        <h3>{total}</h3>
        <span>عملاء عندهم طلبات مقبولة</span>
      </button>

      {segments.map((segment) => (
        <button
          key={segment.value}
          className={`segment-card ${active === segment.value ? "active" : ""}`}
          onClick={() => onSelect(segment.value)}
        >
          <p>
            <span className={`dot ${segment.value.replace(" ", "-")}`}></span>
            {segment.label}
          </p>
          <h3>{counts[segment.value] ?? 0}</h3>
          <span>{segment.desc}</span>
        </button>
      ))}
    </div>
  );
}
