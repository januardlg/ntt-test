import { type ChangeEvent, useEffect, useState } from "react";
import type { Product, ProductResponse } from "../products";
import { PRODUCTS_URL } from "../../../env/dummy-env";

const LIMIT = 10;
const SKIP = 10;

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async (searchQuery = "") => {
    try {
      setLoading(true);
      setError("");
      const params = new URLSearchParams({
        q: searchQuery,
        limit: LIMIT.toString(),
        skip: SKIP.toString(),
      });

      const response = await fetch(PRODUCTS_URL + `/search?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data: ProductResponse = await response.json();

      setProducts(data.products);
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
  }, []);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const handleSearch = () => {
    fetchProducts(search);
  };

  const createProduct = async (product: Partial<Product>) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(PRODUCTS_URL + "/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      const data: Product = await response.json();
      alert("Success Create Product :" + data?.id);

      return data;
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id: number, product: Partial<Product>) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(PRODUCTS_URL + `/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      const data: Product = await response.json();

      alert("Success Update Product :" + data?.id);

      return data;
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(PRODUCTS_URL + `/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      const data: Product = await response.json();

      alert("Success Delete Product :" + data?.id);

      return data;
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    search,

    handleSearchChange,
    handleSearch,

    refetch: fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}
