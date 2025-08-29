"use client";
import { useState, useEffect } from "react";
import {
  fetchAllProducts,
  fetchProductsByCategory,
  searchProducts
} from "../services/products";

export function useProducts({ searchTerm = "", categorySlug = "all", page = 1, limit = 12 }) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      let data;

      if (searchTerm) {
        data = await searchProducts(searchTerm, limit, (page - 1) * limit);
      } else if (categorySlug && categorySlug !== "all") {
        data = await fetchProductsByCategory(categorySlug, limit, (page - 1) * limit);
      } else {
        data = await fetchAllProducts(limit, (page - 1) * limit);
      }

      setProducts(data.products);
      setTotal(data.total);
      setLoading(false);
    };

    fetchData();
  }, [searchTerm, categorySlug, page, limit]);

  return { products, total, loading };
}
