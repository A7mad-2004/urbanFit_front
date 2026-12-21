// التنقل بين الصفحات (الباك إند بيقسم النتائج)
interface PaginationProps {
  page: number;
  lastPage: number;
  onPage: (page: number) => void;
}

export default function Pagination({ page, lastPage, onPage }: PaginationProps) {
  return (
    <div className="admin-pagination">
      <button onClick={() => onPage(page - 1)} disabled={page === 1}>
        <i className="fas fa-chevron-right"></i> السابق
      </button>
      <span>
        صفحة {page} من {lastPage}
      </span>
      <button onClick={() => onPage(page + 1)} disabled={page === lastPage}>
        التالي <i className="fas fa-chevron-left"></i>
      </button>
    </div>
  );
}
