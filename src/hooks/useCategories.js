"use client";
import { useState, useEffect } from "react";
import { fetchCategories } from "../services/products";

export default function useCategories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchCategories();
      setCategories(data);
    };
    fetchData();
  }, []);

  return categories;
}
