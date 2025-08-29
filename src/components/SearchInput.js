"use client";
import React from "react";

export default function SearchInput({ searchTerm, setSearchTerm, sortOrder, setSortOrder }) {
  return (
    <div className="input-container flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-4">
      {/* Arama input */}
      <input
        className="input flex-grow w-full min-w-[200px] px-2 py-1 rounded bg-gray-700 text-white"
        type="text"
        placeholder="Ürün Ara..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Fiyat sıralama dropdown */}
      <div className="flex items-center mt-2 sm:mt-0 ml-0 sm:ml-4">
        <label className="text-[#c8a4ae] dark:text-white mr-2 whitespace-nowrap">Sırala:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="px-2 py-1 rounded bg-gray-700 text-white"
        >
          <option value="">Varsayılan</option>
          <option value="asc">Fiyat: Artan</option>
          <option value="desc">Fiyat: Azalan</option>
        </select>
      </div>
    </div>
  );
}
