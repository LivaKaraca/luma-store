"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import productsData from "../data/products.json"; // yolu projene göre düzelt

const mainCategories = [
  "Oturma Odası",
  "Yemek Odası",
  "Yatak Odası",
  "Genç ve Bebek",
  "Ev Tekstili",
  "Halı",
  "Aydınlatma",
  "Dolap & Antre",
  "Mutfak",
  "Bahçe Mobilyası",
  "Dekorasyon",
  "Storish DEPPO",
  "Düğün Paketleri",
];

// İstersen metrik avgPrice'a çevirebilirsin.
// Şimdilik her ana kategorideki ürün SAYISINI çiziyoruz.
function buildData() {
  return mainCategories.map((cat) => {
    const items = (productsData?.products || []).filter((p) =>
      (p.category || "").startsWith(cat)
    );
    return {
      category: cat,     // X ekseni: SADECE ana kategori isimleri
      count: items.length, // Y ekseni: ürün sayısı (istersen avgPrice yap)
    };
  });
}

export default function CategoryChart() {
  const data = buildData();

  return (
    <div className="w-full h-80 bg-white rounded-xl p-4 shadow">
      <h3 className="text-lg font-semibold mb-2">Ana Kategorilere Göre Ürün Sayısı</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 10, right: 5, left: -5, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          {/* X ekseni SADECE ana kategori etiketlerini gösteriyor */}
          <XAxis
            dataKey="category"
            interval={0}            // hiçbir etiketi atlama
            tick={{ fontSize: 12 }}
            angle={-45}             // uzun etiketler için hafif açı
            textAnchor="end"
            height={40}
          />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#8884d8"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
