import { useState, FormEvent } from "react";

// البحث برقم الطلب وفلتر الحالة
interface OrdersFilterProps {
  filters: { order_id: string; status: string };
  onFilter: (name: string, value: string) => void;
}

export default function OrdersFilter({ filters, onFilter }: OrdersFilterProps) {
  const [search, setSearch] = useState(""); // النص اللي بالـ input قبل ما ينبعت

  // البحث بينبعت لما يضغط Enter أو يطلع من الحقل
  const handleSearch = (e?: FormEvent) => {
    e?.preventDefault();
    const value = search.trim().replace("#", ""); // لو كتب #5 بدل 5
    if (value !== filters.order_id) onFilter("order_id", value);
  };

  return (
    <form className="orders-filter" onSubmit={handleSearch}>
      <div className="search-box">
        <i className="fas fa-search"></i>
        <input
          type="text"
          placeholder="ابحث برقم الطلب..."
          aria-label="ابحث برقم الطلب"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onBlur={() => handleSearch()}
        />
      </div>

      {/* القيم نفس اللي بقاعدة البيانات */}
      <select
        className="filter-select"
        aria-label="الحالة"
        value={filters.status}
        onChange={(e) => onFilter("status", e.target.value)}
      >
        <option value="">كل الحالات</option>
        <option value="قيد_المراجعة">قيد المراجعة</option>
        <option value="مقبول">مقبول</option>
        <option value="مرفوض">مرفوض</option>
        <option value="مرجع">مرجع</option>
        <option value="ملغي">ملغي</option>
      </select>
    </form>
  );
}
