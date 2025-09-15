// src/components/ProductGrid.tsx
import ProductCard from "./ProductCard";
import type { Product } from "./ProductCard";
import "./ProductGrid.css";

type Props = {
  products: Product[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  className?: string;
};

export default function ProductGrid({ products, onIncrease, onDecrease }: Props) {
  return (
    <main className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />
      ))}
    </main>
  );
}
