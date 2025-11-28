import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Payments() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([
    { id: 1, bookingId: 3, amount: 7500, date: "2024-12-20", status: "completed" },
    { id: 2, bookingId: 4, amount: 5000, date: "2024-12-15", status: "completed" },
    { id: 3, bookingId: 1, amount: 8000, date: "2025-01-05", status: "pending" },
    { id: 4, bookingId: 2, amount: 9000, date: "2025-01-10", status: "processing" },
  ]);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) navigate("/");
  // }, [navigate]);

  // Simulate payment processing updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPayments(prevPayments =>
        prevPayments.map(payment =>
          payment.status === "processing" && Math.random() > 0.7
            ? { ...payment, status: "completed" }
            : payment
        )
      );
    }, 8000); // Process payments every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const handleProcessPayment = (id) => {
    setPayments(payments.map(payment =>
      payment.id === id ? { ...payment, status: "completed" } : payment
    ));
  };

  const handleRefundPayment = (id) => {
    setPayments(payments.map(payment =>
      payment.id === id ? { ...payment, status: "refunded" } : payment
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
        <span>🚘 Kick Start Payments</span>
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
        <h2>💳 Payment History</h2>
        <p>View all payment transactions.</p>

        <div className="payment-list">
          {payments.map(payment => (
            <div key={payment.id} className="payment-card">
              <h3>Payment #{payment.id}</h3>
              <p>Booking ID: {payment.bookingId}</p>
              <p>Amount: ₹{payment.amount}</p>
              <p>Date: {payment.date}</p>
              <p>Status: <span className={`status ${payment.status}`}>{payment.status}</span></p>
              <div className="payment-actions">
                {payment.status === "pending" && (
                  <button className="process-btn" onClick={() => handleProcessPayment(payment.id)}>
                    Process Payment
                  </button>
                )}
                {payment.status === "completed" && (
                  <button className="refund-btn" onClick={() => handleRefundPayment(payment.id)}>
                    Refund
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}