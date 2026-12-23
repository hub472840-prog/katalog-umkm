
import { useEffect, useState } from "react";

import {
  deleteProduct,
  getProducts,
  updateProduct
} from "../api/product";

import type {
  product,
  UpdateProductInput
} from "../types/product";

import ProductList from "../components/ProductList";

function ProductsPage() {
  // STATE
const [products, setProducts] = useState<product[]>([]);

  // READ PRODUCT
  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Gagal mengambil produk:", error);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  // DELETE PRODUCT
  async function handleDeleteProduct(id: number) {
    try {
      await deleteProduct(id);

      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );
    } catch (error) {
      console.error("Gagal menghapus produk:", error);
    }
  }

  // UPDATE PRODUCT
  async function handleSaveProduct(
    id: number,
    input: UpdateProductInput
  ) {
    try {
      const updatedProduct = await updateProduct(id, input);

      setProducts((current) =>
        current.map((product) =>
          product.id === id ? updatedProduct : product
        )
      );
    } catch (error) {
      console.error("Gagal memperbarui produk:", error);
    }
  }

  return (
    <div>
      <h1>Daftar Produk</h1>

      <ProductList
        products={products}
        onDelete={handleDeleteProduct}
        onSave={handleSaveProduct}
      />
    </div>
  );
}

export default ProductsPage;
