"use client";

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { fetchProductsByCategory } from "@/services/products";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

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

function parsePrice(priceStr) {
  if (!priceStr) return 0;
  return Number(
    priceStr
      .replace(/\./g, "")
      .replace(",", ".")
      .replace(" TL", "")
      .trim()
  );
}

export default function CategoryPieChart() {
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
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Ana Kategorilere Göre Ortalama Fiyatlar" },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `₺ ${context.raw.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        title: {
          display: true,
          text: "₺ Ortalama Fiyat",
        },
      },
      y: {
        title: {
          display: true,
          text: "Ana Kategoriler",
        },
      },
    },
  };

  return (
    <div className="w-full max-w-full h-[500px] sm:h-[550px] md:h-[600px] lg:h-[650px] px-2 md:px-4">
      <Bar data={chartData} options={chartOptions} />
    </div>
  );
}
