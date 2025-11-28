import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function CarInventory() {
  const navigate = useNavigate();
  const [cars, setCars] = useState([
    { id: 1, model: "Fortuner", brand: "Toyota", licensePlate: "KL01AB1234", dailyRate: 2000, status: "available" },
    { id: 2, model: "Innova", brand: "Toyota", licensePlate: "KL01AB1235", dailyRate: 1800, status: "available" },
    { id: 3, model: "Creta", brand: "Hyundai", licensePlate: "KL01AB1236", dailyRate: 1500, status: "booked" },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCar, setNewCar] = useState({ model: "", brand: "", licensePlate: "", dailyRate: "", status: "available" });

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) navigate("/");
  // }, [navigate]);

  // Simulate live updates for car data
  useEffect(() => {
    const interval = setInterval(() => {
      setCars(prevCars =>
        prevCars.map(car => ({
          ...car,
          status: Math.random() > 0.8 ? (car.status === 'available' ? 'booked' : 'available') : car.status
        }))
      );
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const handleAddCar = () => {
    if (newCar.model && newCar.brand && newCar.licensePlate && newCar.dailyRate) {
      setCars([...cars, { ...newCar, id: cars.length + 1, dailyRate: parseFloat(newCar.dailyRate) }]);
      setNewCar({ model: "", brand: "", licensePlate: "", dailyRate: "", status: "available" });
      setShowAddForm(false);
    }
  };

  const handleDeleteCar = (id) => {
    setCars(cars.filter(car => car.id !== id));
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
        <span>🚘 Kick Start Car Inventory</span>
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
        <h2>🚗 Car Inventory Management</h2>
        <p>Manage your car fleet here.</p>

        <button className="add-btn" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? "Cancel" : "+ Add New Car"}
        </button>

        {showAddForm && (
          <div className="add-form">
            <h3>Add New Car</h3>
            <input
              type="text"
              placeholder="Model"
              value={newCar.model}
              onChange={(e) => setNewCar({ ...newCar, model: e.target.value })}
            />
            <input
              type="text"
              placeholder="Brand"
              value={newCar.brand}
              onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
            />
            <input
              type="text"
              placeholder="License Plate"
              value={newCar.licensePlate}
              onChange={(e) => setNewCar({ ...newCar, licensePlate: e.target.value })}
            />
            <input
              type="number"
              placeholder="Daily Rate"
              value={newCar.dailyRate}
              onChange={(e) => setNewCar({ ...newCar, dailyRate: e.target.value })}
            />
            <select
              value={newCar.status}
              onChange={(e) => setNewCar({ ...newCar, status: e.target.value })}
            >
              <option value="available">Available</option>
              <option value="booked">Booked</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <button onClick={handleAddCar}>Add Car</button>
          </div>
        )}

        <div className="car-list">
          {cars.map(car => (
            <div key={car.id} className="car-card">
              <h3>{car.brand} {car.model}</h3>
              <p>License: {car.licensePlate}</p>
              <p>Rate: ₹{car.dailyRate}/day</p>
              <p>Status: <span className={`status ${car.status}`}>{car.status}</span></p>
              <button className="delete-btn" onClick={() => handleDeleteCar(car.id)}>Delete</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}