import CategoryCard from "./CategoryCard";

// شبكة التصنيفات
interface Category {
  id: number;
  name: string;
  image_url: string | null;
  products_count: number;
}

interface CategoriesProps {
  categories: Category[];
  deletingId: number | null;
  onDelete: (id: number) => void;
}

export default function Categories({ categories, deletingId, onDelete }: CategoriesProps) {
  return (
    <div className="products-grid">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          deleting={deletingId === category.id}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
