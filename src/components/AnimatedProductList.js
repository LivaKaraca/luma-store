"use client";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "./ProductCard";

export default function AnimatedProductList({ products, isShoppingMode, onProductClick, cartItems }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  if (!products || !Array.isArray(products) || products.length === 0) {
    return <p className="text-center text-gray-500 mt-8">Ürün bulunamadı.</p>;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <AnimatePresence>
        {products.map((product) => (
          <motion.div key={product.id} variants={itemVariants} layout>
            <ProductCard
              product={product}
              isShoppingMode={isShoppingMode}
              onProductClick={onProductClick}
              isSelected={cartItems.some((item) => item.id === product.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
