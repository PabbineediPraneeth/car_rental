import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Bookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([
    { id: 1, userId: 1, carId: 1, startDate: "2025-01-01", endDate: "2025-01-05", totalPrice: 8000, status: "active" },
    { id: 2, userId: 2, carId: 2, startDate: "2025-01-02", endDate: "2025-01-07", totalPrice: 9000, status: "active" },
    { id: 3, userId: 1, carId: 3, startDate: "2024-12-15", endDate: "2024-12-20", totalPrice: 7500, status: "completed" },
  ]);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) navigate("/");
  // }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const handleStatusChange = (id, newStatus) => {
    setBookings(bookings.map(booking =>
      booking.id === id ? { ...booking, status: newStatus } : booking
    ));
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
        <span>🚘 Kick Start Bookings</span>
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
        <h2>📅 Booking Management</h2>
        <p>View and manage all bookings.</p>

        <div className="booking-list">
          {bookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <h3>Booking #{booking.id}</h3>
              <p>User ID: {booking.userId}</p>
              <p>Car ID: {booking.carId}</p>
              <p>From: {booking.startDate} To: {booking.endDate}</p>
              <p>Total: ₹{booking.totalPrice}</p>
              <p>Status: <span className={`status ${booking.status}`}>{booking.status}</span></p>
              <select
                value={booking.status}
                onChange={(e) => handleStatusChange(booking.id, e.target.value)}
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}