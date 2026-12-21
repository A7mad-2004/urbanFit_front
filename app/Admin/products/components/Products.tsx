import ProductCard from "./ProductCard";

// شبكة المنتجات
interface Product {
  id: number;
  name: string;
  status: string;
  price: number;
  size: string | null;
  quantity: number;
  image_url: string | null;
}

interface ProductsProps {
  products: Product[];
  deletingId: number | null;
  onDelete: (productId: number) => void;
}

export default function Products({ products, deletingId, onDelete }: ProductsProps) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          deleting={deletingId === product.id}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
