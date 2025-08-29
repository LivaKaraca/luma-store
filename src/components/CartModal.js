"use client";

import { useState, useEffect } from "react";

export default function CartModal({ isOpen, onClose, items, onRemove, onCheckout, darkMode }) {
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
  setQuantities(prev => {
    const updated = { ...prev };
    items.forEach(item => {
      if (!updated[item.name]) {
        updated[item.name] = item.quantity || 1;
      }
    });
    return updated;
  });
}, [items]);

// Adet arttır/azalt fonksiyonu
const changeQuantity = (name, delta) => {
  setQuantities(prev => {
    const current = prev[name] || 1;
    const next = current + delta;

    // Minimum 1, maksimum 10
    return {
      ...prev,
      [name]: Math.max(1, Math.min(10, next))
    };
  });
};
  // Fiyat string'ini float'a çevir
  const parsePrice = (priceStr) => {
    return parseFloat(
      priceStr
        .replace(/\./g, "") // bin ayracı noktaları kaldır
        .replace(",", ".")  // ondalık virgülü noktaya çevir
        .replace(/[^\d.]/g, "") // TL gibi karakterleri kaldır
    );
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-transparent z-40"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-80 shadow-lg z-50 transform transition-transform duration-300 flex flex-col`}
        style={{
          backgroundColor: darkMode ? "#1f1f1f" : "white",
          color: darkMode ? "white" : "black",
          borderLeft: `1px solid ${darkMode ? "#444" : "#e5e5e5"}`,
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Header */}
        <div
          className="flex justify-between items-center p-4 border-b"
          style={{ borderBottomColor: darkMode ? "#444" : "#e5e5e5" }}
        >
          <h2 className="font-bold text-lg">Sepetiniz</h2>
          <button
            onClick={onClose}
            className="text-xl font-bold px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            &times;
          </button>
        </div>

        {/* Ürün Listesi */}
        <div className="p-4 flex flex-col gap-4 overflow-y-auto flex-1">
          {items.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400">Sepet boş</p>
          ) : (
            items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                <span className="truncate font-medium">{item.name}</span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{item.price} TL</span>

{/* Adet butonları */}
<div className="flex items-center gap-2 mt-1">
  <button
    onClick={() => changeQuantity(item.name, -1)}
    disabled={(quantities[item.name] || 1) <= 1}
    className={`px-2 py-1 rounded transition ${
      (quantities[item.name] || 1) <= 1
        ? "bg-gray-0 cursor-not-allowed"
        : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-100"
    }`}
  >
    -
  </button>

  <span className="px-2">{quantities[item.name]}</span>

  <button
    onClick={() => changeQuantity(item.name, 1)}
    disabled={(quantities[item.name] || 1) >= 10}
    className={`px-2 py-1 rounded transition ${
      (quantities[item.name] || 1) >= 10
        ? "bg-gray-0 cursor-not-allowed"
        : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-100"
    }`}
  >
    +
  </button>

  <button
    onClick={() => onRemove(item.name)}
    className="text-red-500 ml-auto"
  >
    X
  </button>
</div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="p-4 border-t flex justify-between items-center"
            style={{ borderTopColor: darkMode ? "#444" : "#e5e5e5" }}
          >
            <span className="font-bold">
              Toplam:{" "}
              {items
                .reduce(
                  (acc, i) =>
                    acc +
                    parsePrice(i.price) *
                      (quantities[i.name] || 1),
                  0
                )
                .toFixed(2)}{" "}
              TL
            </span>
            <button
              onClick={onCheckout}
              className="px-3 py-1 rounded text-white"
              style={{ backgroundColor: darkMode ? "#C85FA3" : "#B95FC8" }}
            >
              Onayla
            </button>
          </div>
        )}
      </div>
    </>
  );
}
