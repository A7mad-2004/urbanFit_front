import Link from "next/link";

// كرت تصنيف واحد (حسب ما يرجعه categoryController@index)
interface CategoryCardProps {
  category: {
    id: number;
    name: string;
    image_url: string | null;
    products_count: number;
  };
  deleting: boolean;
  onDelete: (id: number) => void;
}

export default function CategoryCard({ category, deleting, onDelete }: CategoryCardProps) {
  return (
    <article className="product-card">
      <div className="product-image">
        {category.image_url ? (
          <img src={category.image_url} alt={category.name} loading="lazy" />
        ) : (
          <i className="fas fa-tags"></i>
        )}
      </div>

      <div className="product-info">
        <h4>{category.name}</h4>
        <p className="product-meta">عدد المنتجات: {category.products_count}</p>

        <div className="product-actions">
          <Link href={`/Admin/categories/${category.id}/edit`} className="btn-edit">
            <i className="fas fa-edit"></i> تعديل
          </Link>
          <button className="btn-delete" onClick={() => onDelete(category.id)} disabled={deleting}>
            <i className="fas fa-trash"></i> {deleting ? "جاري الحذف..." : "حذف"}
          </button>
        </div>
      </div>
    </article>
  );
}
