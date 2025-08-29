"use client";

import { useEffect, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

import { fetchProductsByCategory } from "@/services/products";

ChartJS.register(Title, Tooltip, Legend, ArcElement);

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

// price string -> number parse fonksiyonu
function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return Number(
    priceStr
      .replace(/\./g, "")  // binlik ayırıcıları kaldır
      .replace(",", ".")   // virgülü noktaya çevir
      .replace(" TL", "")  // " TL" ifadesini kaldır
      .trim()
  );
}

export default function DoughnutChart() {
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const results = await Promise.all(
          mainCategories.map(async (cat) => {
            const data = await fetchProductsByCategory(cat, 200, 0);
            const prices = data.products.map((p) => parsePrice(p.price));

            const avgPrice =
              prices.length > 0
                ? prices.reduce((sum, val) => sum + val, 0) / prices.length
                : 0;

            return { name: cat, avgPrice: Number(avgPrice.toFixed(2)) };
          })
        );

        setCategoryData(results);
      } catch (error) {
        console.error("Kategori verileri alınamadı:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p>Grafik yükleniyor...</p>;

  const chartData = {
    labels: categoryData.map((c) => c.name),
    datasets: [
      {
        label: "Ortalama Fiyat (₺)",
        data: categoryData.map((c) => c.avgPrice),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
          "rgba(255, 159, 64, 0.6)",
          "rgba(199, 199, 199, 0.6)",
          "rgba(83, 102, 255, 0.6)",
          "rgba(255, 99, 71, 0.6)",
          "rgba(60, 179, 113, 0.6)",
          "rgba(255, 215, 0, 0.6)",
          "rgba(138, 43, 226, 0.6)",
          "rgba(255, 140, 0, 0.6)",
        ],
        borderColor: "white",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          font: { size: 12 },
          boxWidth: 18,
        },
      },
      title: { display: true, text: "Ana Kategorilere Göre Ortalama Fiyatlar" },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `₺ ${context.raw.toFixed(2)}`;
          },
        },
      },
    },
    animation: {
      duration: 1500,
      easing: "easeOutQuart",
    },
  };

  return (
    <div style={{ width: "100%", height: "400px" }}>
      <Doughnut data={chartData} options={chartOptions} />
    </div>
  );
}
