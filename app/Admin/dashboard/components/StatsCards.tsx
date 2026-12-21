import StatCard from "./StatCard";

// كروت الإحصائيات: الإيرادات بنص، والطلبات والعملاء تحت بعض بالنص التاني
interface StatsCardsProps {
  stats: {
    sales: number;
    order_count: number;
    user_count: number;
    order_statuses: Record<string, number>; // { "قيد_المراجعة": 3, "ملغي": 2 }
    new_users: number;
    buyers: number;
  };
}

// الحالات بالترتيب (القيم نفس اللي بقاعدة البيانات)
const statuses = [
  { value: "قيد_المراجعة", label: "قيد المراجعة", color: "#d97706" },
  { value: "مقبول", label: "مقبول", color: "#059669" },
  { value: "مرفوض", label: "مرفوض", color: "#dc2626" },
  { value: "مرجع", label: "مرجع", color: "#8a7a5f" },
  { value: "ملغي", label: "ملغي", color: "#2d2a26" },
];

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="stats-grid">
      <StatCard
        label="الإيرادات"
        value={stats.sales.toLocaleString("en-US", { minimumFractionDigits: 2 })}
        unit="شيكل"
        main
      />
      <StatCard
        label="الطلبات"
        value={stats.order_count}
        // بنعرض بس الحالات اللي فيها طلبات
        details={statuses
          .filter((status) => stats.order_statuses[status.value] > 0)
          .map((status) => ({ ...status, value: stats.order_statuses[status.value] }))}
      />
      <StatCard
        label="العملاء"
        value={stats.user_count}
        details={[
          { label: "جديد آخر 7 أيام", value: stats.new_users, color: "#d97757" },
          { label: "طلبوا من المتجر", value: stats.buyers, color: "#2d2a26" },
        ]}
      />
    </div>
  );
}
