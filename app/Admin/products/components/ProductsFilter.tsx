import { useState, FormEvent } from "react";

// البحث والفلاتر: الاسم، التصنيف، الحالة، الترتيب
interface ProductsFilterProps {
  filters: { name: string; category_id: string; status: string; sort: string };
  categories: { id: number; name: string }[];
  onFilter: (name: string, value: string) => void;
}

export default function ProductsFilter({ filters, categories, onFilter }: ProductsFilterProps) {
  const [search, setSearch] = useState(""); // النص اللي بالـ input قبل ما ينبعت

  // البحث بينبعت لما يضغط Enter أو يطلع من الحقل
  const handleSearch = (e?: FormEvent) => {
    e?.preventDefault();
    const value = search.trim();
    if (value !== filters.name) onFilter("name", value);
  };

  return (
    <form className="products-actions" onSubmit={handleSearch}>
      <div className="search-box">
        <i className="fas fa-search"></i>
        <input
          type="text"
          placeholder="بحث عن منتج..."
          aria-label="بحث عن منتج"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onBlur={() => handleSearch()}
        />
      </div>

      <select
        className="filter-select"
        aria-label="التصنيف"
        value={filters.category_id}
        onChange={(e) => onFilter("category_id", e.target.value)}
      >
        <option value="">جميع التصنيفات</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <select
        className="filter-select"
        aria-label="الحالة"
        value={filters.status}
        onChange={(e) => onFilter("status", e.target.value)}
      >
        <option value="">كل الحالات</option>
        <option value="active">متاح</option>
        <option value="inactive">غير متاح</option>
      </select>

      <select
        className="filter-select"
        aria-label="الترتيب"
        value={filters.sort}
        onChange={(e) => onFilter("sort", e.target.value)}
      >
        <option value="latest">الأحدث</option>
        <option value="asc">السعر: من الأقل</option>
        <option value="desc">السعر: من الأعلى</option>
      </select>
    </form>
  );
}
