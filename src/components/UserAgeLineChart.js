"use client";
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function UserAgeLineChart({ users }) {
  // Veriyi grafik için hazırlama
  const ageCounts = {};
  users.forEach(user => {
    const age = user.age;
    ageCounts[age] = (ageCounts[age] || 0) + 1;
  });

  const sortedAges = Object.keys(ageCounts).sort((a, b) => a - b);
  const dataValues = sortedAges.map(age => ageCounts[age]);

  const data = {
    labels: sortedAges,
    datasets: [
      {
        label: 'Kullanıcı Yaşı Dağılımı',
        data: dataValues,
        fill: false,
        backgroundColor: 'rgb(255, 99, 132)',
        borderColor: 'rgba(249, 93, 127, 0.5)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // container yüksekliğine uyumlu
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Kullanıcı Yaş Dağılımı' },
    },
  };

  return (
    <div className="w-full h-80 sm:h-96 md:h-[500px]">
      <Line data={data} options={options} />
    </div>
  );
}
