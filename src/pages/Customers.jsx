import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Customers() {
  const navigate = useNavigate();
  const customers = [
    { id: 1, username: "john_doe", email: "john@example.com" },
    { id: 2, username: "jane_smith", email: "jane@example.com" },
    { id: 3, username: "bob_wilson", email: "bob@example.com" },
  ];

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
        <span>🚘 Kick Start Customers</span>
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
        <h2>👥 Customer Management</h2>
        <p>View all registered customers.</p>

        <div className="customer-list">
          {customers.map(customer => (
            <div key={customer.id} className="customer-card">
              <h3>{customer.username}</h3>
              <p>Email: {customer.email}</p>
              <p>ID: {customer.id}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}