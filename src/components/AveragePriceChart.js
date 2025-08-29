"use client";
import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { getAveragePriceByCategory } from "../services/products";

function AveragePriceChart() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const data = getAveragePriceByCategory(); // tüm ürünler
    setChartData(data);
  }, []);

  return React.createElement(
    ResponsiveContainer,
    { width: "100%", height: 400 },
    React.createElement(
      LineChart,
      { data: chartData, margin: { top: 20, right: 30, left: 20, bottom: 5 } },
      React.createElement(CartesianGrid, { strokeDasharray: "3 3" }),
      React.createElement(XAxis, { dataKey: "category" }),
      React.createElement(YAxis, null),
      React.createElement(Tooltip, {
        formatter: value =>
          value.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })
      }),
      React.createElement(Legend, null),
      React.createElement(Line, { type: "monotone", dataKey: "averagePrice", stroke: "#8884d8" })
    )
  );
}

export default AveragePriceChart;
