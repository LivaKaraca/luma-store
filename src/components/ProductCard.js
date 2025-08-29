"use client";

import { BsHeart, BsHeartFill } from "react-icons/bs";
import { useState } from "react";

export default function ProductCard({
  product,
  isShoppingMode,
  onProductClick,
  isSelected,
  onFavoriteClick,
  isFavorite,
}) {
  const [favoriteHovered, setFavoriteHovered] = useState(false);

  if (!product) return null;

  const productName = product.name || "Ürün Adı Yok";
  const productImage =
    product.image_url ||
    `https://placehold.co/400x300/F0F0F0/333333?text=${productName.replace(
      /\s/g,
      "+"
    )}`;

  return (
    <div
      className={`border rounded-lg shadow-md overflow-hidden relative w-full h-auto
                 transform transition-transform duration-300
                 hover:scale-105 hover:shadow-xl flex flex-col`} // Hover efekti eklendi
    >
      {/* Ürün görseli */}
      <div className="relative h-48">
        <img
          src={productImage}
          alt={productName}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Favori butonu */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteClick(product);
          }}
          onMouseEnter={() => setFavoriteHovered(true)}
          onMouseLeave={() => setFavoriteHovered(false)}
          className="absolute top-2 right-2 w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform transform hover:scale-110"
          style={{
            backgroundColor: isFavorite || favoriteHovered ? "#790f46ff" : "#ffffffaa",
            color: isFavorite || favoriteHovered ? "#fff" : "#790f46ff",
          }}
        >
          {isFavorite ? <BsHeartFill size={20} /> : <BsHeart size={20} />}
        </button>
      </div>

      {/* Ürün bilgileri */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <h3 className="text-lg font-semibold text-lg">{productName}</h3>
        <p className="text-gray-600 mt-1">{product.price}</p>

        {/* Alışveriş Modu Butonu */}
        {isShoppingMode && (
          <button
            className="shop-button mt-4 w-full py-2 rounded-lg font-medium text-white relative overflow-hidden"
            onClick={(e) => {
              e.stopPropagation();
              onProductClick(product);
            }}
          >
            <span className="relative z-10">{isSelected ? "Sepetten Çıkar" : "Sepete Ekle"}</span>

            {/* Hover efekti için after */}
            <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#0ce39a] via-[#69007f] to-[#fc0987] blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"></span>

            {/* before efekti ile hafif koyuluk */}
            <span className="absolute inset-0 rounded-lg bg-black/30 transition-opacity duration-300 group-hover:opacity-0"></span>
          </button>
        )}
      </div>
    </div>
  );
}