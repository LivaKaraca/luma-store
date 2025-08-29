"use client";

import { useEffect, useState } from "react";
import CategoryChart from "@/components/CategoryChart";
import CategoryPieChart from "@/components/CategoryPieChart";
import DoughnutChart from "@/components/DoughnutChart";
import UserAgeLineChart from "@/components/UserAgeLineChart";
import { getUsers } from "@/services/data";

export default function ChartsPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const usersData = await getUsers();
      setUsers(usersData);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const styles = {
    chartContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
    },
    chartBox: {
      flex: "1 1 300px",
      maxWidth: "500px",
      minHeight: "300px",
      background: "#fff",
      padding: "10px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Grafikler Yükleniyor...</h1>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Grafikler</h1>

      <div style={styles.chartContainer}>
        {/* Kullanıcı Yaşı Grafiği */}
        <div style={styles.chartBox}>
          <UserAgeLineChart users={users} />
        </div>
        
        {/* Diğer Grafikler */}
        <div style={styles.chartBox}>
          <CategoryChart />
        </div>
        <div style={styles.chartBox}>
          <CategoryPieChart />
        </div>
        <div style={styles.chartBox}>
          <DoughnutChart />
        </div>
      </div>
    </div>
  );
}