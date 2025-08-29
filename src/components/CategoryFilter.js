"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = {
  "Oturma Odası": [
    "Koltuk Takımı",
    "Köşe Koltuk",
    "Kanepe ve Koltuk",
    "Tekli Koltuk & Berjer",
    "Sallanan Sandalye ve Koltuk",
    "Tv Koltuğu",
    "Çay Seti Koltuk Takımı",
    "Puf",
    "Sehpa",
    "Tv Ünitesi",
    "Kitaplık",
  ],
  "Yemek Odası": [
    "Yemek Odası Takımı",
    "Yemek Masası",
    "Sandalye ve Bench",
    "Konsol ve Vitrin",
    "Konsol Aynası",
  ],
  "Genç ve Bebek": {
    "Genç Odası": [
      "Genç Odası Takımı",
      "Ranza",
      "Karyola/Başlık",
      "Gardırop",
      "Şifonyer",
      "Komodin",
      "Çalışma Masası",
      "Kitaplık",
      "Çalışma Sandalyesi",
      "Yatak",
      "Baza/Başlık",
    ],
    "Çocuk Odası": [
      "Çocuk Odası Takımı",
      "Gardırop",
      "Çalışma Masası",
      "Karyola/Başlık",
      "Şifonyer",
      "Komodin",
    ],
    "Bebek Odası": [
      "Bebek Odası Takımı",
      "Beşik ve Bebek Yatağı",
      "Gardırop",
      "Şifonyer",
      "Şifonyer Ayna",
    ],
  },
  "Ev Tekstili": [
    "Nevresim Takımı",
    "Nevresim Seti",
    "Koltuk Şalı",
    "Yastık",
    "Pike",
    "Havlu",
    "Çarşaf",
    "Alez",
    "Yorgan",
    "Kırlent ve Kırlent Kılıfı",
    "Battaniye",
    "Yatak Örtüsü",
    "Banyo Paspası",
  ],
  "Halı": ["Makine Halısı", "Kilim", "Yün Halı", "Şönil Halı", "Jüt Halı", "Shaggy Halı", "Çocuk Halısı"],
  "Aydınlatma": ["Lambader", "Abajur", "Avize", "Aplik"],
  "Dolap & Antre": ["Portmanto ve Vestiyer", "Dresuar", "Çok Amaçlı Dolap"],
  "Mutfak": ["Mutfak Mobilyası", "Mutfak Masası Takımı", "Mutfak Masası", "Mutfak Sandalyesi & Bench", "Çok Amaçlı Mutfak Dolabı"],
  "Bahçe Mobilyası": ["Bahçe ve Balkon Koltuğu", "Bahçe Yemek Masa Seti", "Bahçe Çay Seti Koltuk Takımı", "Rattan Bahçe Mobilyası", "Salıncak ve Hamak", "Kamp Malzemeleri"],
  "Dekorasyon": ["Biblo", "Vazo", "Tablo ve Pano", "Ayna", "Dekoratif Obje"],
  "Storish DEPPO": ["Oturma Odası DEPPO", "Yemek Odası DEPPO", "Yatak Odası DEPPO", "Genç & Çocuk Odası DEPPO", "Mutfak DEPPO", "Dekorasyon DEPPO", "Bahçe Mobilyası DEPPO"],
  "Düğün Paketleri": [],
};

export default function CategoryFilter({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  const renderSubcategories = (sub) => {
    if (!sub) return null;

    if (typeof sub === "object" && !Array.isArray(sub)) {
      return (
        <div className="flex gap-4">
          {Object.entries(sub).map(([subName, items]) => (
            <div key={subName}>
              <p className="text-white font-semibold mb-2">{subName}</p>
              {items.map((item) => (
                <button
                  key={item}
                  onClick={() => onSelect(item)}
                  className="block px-3 py-1 rounded mb-1 text-sm text-white hover:bg-[var(--color-4)] transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          ))}
        </div>
      );
    }

    return sub.map((item) => (
      <button
        key={item}
        onClick={() => onSelect(item)}
        className="block px-3 py-1 rounded mb-1 text-sm text-white hover:bg-[var(--color-4)] transition-colors"
      >
        {item}
      </button>
    ));
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6 relative">
      <button
        onClick={() => onSelect(null)}
        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-[var(--color-4)] shadow-md transition-colors"
      >
        Tümü
      </button>

      {Object.entries(categories).map(([mainCat, subCats]) => (
        <div
          key={mainCat}
          className="relative"
          onMouseEnter={() => setHovered(mainCat)}
          onMouseLeave={() => setHovered(null)}
        >
          <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-[var(--color-4)] shadow-md transition-colors">
            {mainCat}
          </button>

          <AnimatePresence>
            {hovered === mainCat && subCats && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-0 top-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-4 z-30 min-w-[220px]"
              >
                {renderSubcategories(subCats)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
