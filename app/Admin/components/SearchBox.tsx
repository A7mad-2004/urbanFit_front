import { useState, FormEvent } from "react";

// مربع البحث (بينبعت لما يضغط Enter أو يطلع من الحقل)
interface SearchBoxProps {
  placeholder: string;
  value: string; // البحث الحالي
  onSearch: (value: string) => void;
}

export default function SearchBox({ placeholder, value, onSearch }: SearchBoxProps) {
  const [search, setSearch] = useState(""); // النص اللي بالـ input قبل ما ينبعت

  const handleSearch = (e?: FormEvent) => {
    e?.preventDefault();
    if (search.trim() !== value) onSearch(search.trim());
  };

  return (
    <form className="search-box" onSubmit={handleSearch}>
      <i className="fas fa-search"></i>
      <input
        type="text"
        placeholder={placeholder}
        aria-label={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onBlur={() => handleSearch()}
      />
    </form>
  );
}
