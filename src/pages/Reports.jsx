import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Reports() {
  const navigate = useNavigate();
  const reportData = {
    totalRevenue: 12500,
    totalBookings: 4,
    activeBookings: 2,
    availableCars: 3,
    totalUsers: 5
  };

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) navigate("/");
  // }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const menuMap = {
    "Dashboard": "/dashboard",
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
        <span>🚘 Kick Start Reports</span>
        <div className="header-actions">
          <button className="header-btn" onClick={() => navigate("/dashboard")}>
            ← Back to Dashboard
          </button>
          <button className="header-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </header>
      <aside className="sidebar">
        <h3>📋 Menu</h3>
        <ul>
          <li onClick={() => handleMenuClick("Dashboard")}>📊 Dashboard</li>
          <li onClick={() => handleMenuClick("Car Inventory")}>🚗 Car Inventory</li>
          <li onClick={() => handleMenuClick("Bookings")}>📅 Bookings</li>
          <li onClick={() => handleMenuClick("Customers")}>👥 Customers</li>
          <li onClick={() => handleMenuClick("Payments")}>💳 Payments</li>
          <li onClick={() => handleMenuClick("Reports")}>📊 Reports</li>
        </ul>
      </aside>
      <main className="content">
        <h2>📊 Business Reports</h2>
        <p>Comprehensive analytics and insights.</p>

        <div className="report-cards">
          <div className="report-card">
            <h3>Total Revenue</h3>
            <div className="report-value">₹{reportData.totalRevenue.toLocaleString()}</div>
            <p>From completed bookings</p>
          </div>
          <div className="report-card">
            <h3>Total Bookings</h3>
            <div className="report-value">{reportData.totalBookings}</div>
            <p>All time bookings</p>
          </div>
          <div className="report-card">
            <h3>Active Bookings</h3>
            <div className="report-value">{reportData.activeBookings}</div>
            <p>Currently active</p>
          </div>
          <div className="report-card">
            <h3>Available Cars</h3>
            <div className="report-value">{reportData.availableCars}</div>
            <p>Ready for booking</p>
          </div>
          <div className="report-card">
            <h3>Total Users</h3>
            <div className="report-value">{reportData.totalUsers}</div>
            <p>Registered customers</p>
          </div>
        </div>

        <div className="charts-placeholder">
          <h3>📈 Charts & Analytics</h3>
          <p>Advanced reporting features coming soon...</p>
          <div className="chart-placeholder">
            Revenue Trends Chart
          </div>
          <div className="chart-placeholder">
            Booking Statistics Chart
          </div>
        </div>
      </main>
    </div>
  );
}