import { useState } from "react";
import "./products.css";
import ProductDialog from "./products.dialog";
import Card from "../../components/product-card";
import type { Product } from "./products";
import { useProducts } from "./hooks/useProducts";

export default function ProductContainer() {
  const {
    products,
    search,
    // loading,
    // error,
    handleSearchChange,
    handleSearch,
    createProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const [dialogMode, setDialogMode] = useState<"create" | "detail" | null>(
    null,
  );

  const [selectedProduct, setSelectedProduct] = useState<Product>();

  return (
    <>
      <div className="product-toolbar">
        <div className="search-bar">
          <input
            placeholder="Search product..."
            value={search}
            onChange={handleSearchChange}
          />

          <button onClick={handleSearch}>Search</button>
        </div>

        <button onClick={() => setDialogMode("create")}>Add Product</button>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <Card
            key={product?.id}
            product={product}
            onOpenDialog={() => {
              setSelectedProduct(product);
              setDialogMode("detail");
            }}
          />
        ))}
      </div>

      {dialogMode && (
        <ProductDialog
          mode={dialogMode}
          product={selectedProduct}
          createProduct={createProduct}
          updateProduct={updateProduct}
          deleteProduct={deleteProduct}
          onClose={() => {
            setDialogMode(null);
            setSelectedProduct(undefined);
          }}
        />
      )}
    </>
  );
}
