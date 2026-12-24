
import type {
  product,
  UpdateProductInput
} from "../types/product";

import ProductCard from "./ProductCard";

interface ProductListProps {
  products: product[];
  onDelete: (id: number) => Promise<void>;
  onSave: (
    id: number,
    input: UpdateProductInput
  ) => Promise<void>;
}

function ProductList({
  products,
  onDelete,
  onSave
}: ProductListProps) {
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          onSave={onSave}
        />
      ))}
    </div>
  );
}

export default ProductList;
