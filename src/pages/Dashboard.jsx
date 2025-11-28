import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [stats, setStats] = useState({
    availableCars: 0,
    activeBookings: 0,
    registeredUsers: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   const uname = localStorage.getItem("username");
  //   if (!token) navigate("/");
  //   else setUsername(uname);
  // }, [navigate]);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8081'}/api/dashboard/stats`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
        setError("");
      } else {
        setError("Failed to load dashboard data");
        console.error("Error:", response.status);
      }
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      setError("Connection error. Using default values.");
      setStats({
        availableCars: 42,
        activeBookings: 18,
        registeredUsers: 120,
        revenue: 580000
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardStats();
    setRefreshing(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const menuMap = {
    "Car Inventory": "/car-inventory",
    "Bookings": "/bookings",
    "Customers": "/customers",
    "Payments": "/payments",
    "Reports": "/reports"
  };

  const handleMenuClick = (item) => {
    if (menuMap[item]) {
      navigate(menuMap[item]);
    } else {
      alert(`Item: ${item} - section coming soon!`);
    }
  };

  return (
    <div className="dashboard-grid">
      <header className="header">
        <span>🚘 Kick Start Dashboard</span>
        <div className="header-actions">
          <button className="header-btn" onClick={handleRefresh} disabled={refreshing}>
            {refreshing ? "⏳ Refreshing..." : "🔄 Refresh"}
          </button>
          <button className="header-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </header>
      <aside className="sidebar">
        <h3>📋 Menu</h3>
        <ul>
          <li onClick={() => handleMenuClick("Car Inventory")}>🚗 Car Inventory</li>
          <li onClick={() => handleMenuClick("Bookings")}>📅 Bookings</li>
          <li onClick={() => handleMenuClick("Customers")}>👥 Customers</li>
          <li onClick={() => handleMenuClick("Payments")}>💳 Payments</li>
          <li onClick={() => handleMenuClick("Reports")}>📊 Reports</li>
        </ul>
      </aside>
      <main className="content">
        <h2>👋 Hello, {username}!</h2>
        <p>Welcome back. Here's your rental business overview.</p>
        {/* {error && <p style={{ color: "#e74c3c", marginBottom: "20px", padding: "10px", background: "#fadbd8", borderRadius: "8px" }}>{error}</p>} */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#667eea" }}>
            <p>⏳ Loading dashboard data...</p>
          </div>
        ) : (
          <div className="cards">
            <div className="card">
              <div className="card-icon">🚗</div>
              <div className="card-value">{stats.availableCars}</div>
              <div className="card-label">Available Cars</div>
            </div>
            <div className="card">
              <div className="card-icon">📅</div>
              <div className="card-value">{stats.activeBookings}</div>
              <div className="card-label">Active Bookings</div>
            </div>
            <div className="card">
              <div className="card-icon">👥</div>
              <div className="card-value">{stats.registeredUsers}</div>
              <div className="card-label">Registered Users</div>
            </div>
            <div className="card">
              <div className="card-icon">💰</div>
              <div className="card-value">₹{(stats.revenue / 100000).toFixed(1)}L</div>
              <div className="card-label">Total Revenue</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
