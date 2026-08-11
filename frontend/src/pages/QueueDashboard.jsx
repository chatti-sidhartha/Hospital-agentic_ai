import { useEffect, useState } from "react";
import QueueTable from "../components/QueueTable";
import "../styles/QueueDashboard.css";
import { getQueue, getQueueStats } from "../services/api";

const REFRESH_INTERVAL_MS = 10000;

const QueueDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [stats, setStats] = useState({
    totalPatients: 0,
    waiting: 0,
    inProgress: 0,
    completed: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [queueData, statsData] = await Promise.all([getQueue(), getQueueStats()]);
        setPatients(queueData);
        setStats(statsData);
        setError("");
      } catch (err) {
        setError("Unable to load queue data. Please make sure the backend server is running.");
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="queue-dashboard">

      <h1>Hospital Queue Dashboard</h1>

      <div className="stats">

        <div className="stat-card">
          <h2>{stats.totalPatients}</h2>
          <p>Total Patients</p>
        </div>

        <div className="stat-card">
          <h2>{stats.waiting}</h2>
          <p>Waiting</p>
        </div>

        <div className="stat-card">
          <h2>{stats.inProgress}</h2>
          <p>In Progress</p>
        </div>

        <div className="stat-card">
          <h2>{stats.completed}</h2>
          <p>Completed</p>
        </div>

      </div>

      {loading && <p style={{ textAlign: "center" }}>Loading queue...</p>}
      {error && <p style={{ textAlign: "center", color: "#d32f2f" }}>{error}</p>}
      {!loading && !error && <QueueTable patients={patients} />}

    </div>
  );
};

export default QueueDashboard;
