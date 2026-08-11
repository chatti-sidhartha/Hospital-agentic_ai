import { useEffect, useState } from "react";
import "../styles/AdminDashboard.css";
import { getAdminStats } from "../services/api";

const REFRESH_INTERVAL_MS = 10000;

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    emergencyCases: 0,
    availableDoctors: 0,
    activeAgents: 0,
    averageWaitingTime: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await getAdminStats();
        setStats(data);
        setError("");
      } catch (err) {
        setError("Unable to load admin statistics. Please make sure the backend server is running.");
      }
    };

    loadStats();
    const interval = setInterval(loadStats, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="admin-dashboard">

      <h1>🏥 Admin Dashboard</h1>

      <p className="admin-subtitle">
        Hospital Overview & Analytics
      </p>

      {error && <p style={{ textAlign: "center", color: "#d32f2f" }}>{error}</p>}

      <div className="admin-stats">

        <div className="admin-card">
          <h2>{stats.totalPatients}</h2>
          <p>👥 Total Patients</p>
        </div>

        <div className="admin-card">
          <h2>{stats.emergencyCases}</h2>
          <p>🚨 Emergency Cases</p>
        </div>

        <div className="admin-card">
          <h2>{stats.availableDoctors}</h2>
          <p>👨‍⚕️ Available Doctors</p>
        </div>

        <div className="admin-card">
          <h2>{stats.activeAgents}</h2>
          <p>🤖 Active AI Agents</p>
        </div>

        <div className="admin-card">
          <h2>{stats.averageWaitingTime} min</h2>
          <p>⏱ Avg Waiting Time</p>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
