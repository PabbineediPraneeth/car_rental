import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:8081'}/auth/login`, form);
      localStorage.setItem("token", res.data);
      localStorage.setItem("username", form.username);
      navigate("/dashboard");
    } catch (err) {
      setError("❌ Invalid credentials. Please try again.");
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container car-theme">
      <div className="auth-box">
        <div className="auth-icon">🚘</div>
        <h2>Kick Start</h2>
        <p className="auth-subtitle">Your Premium Car Rental Management System</p>
        
        <form onSubmit={handleLogin}>
          {error && <div className="error-message">{error}</div>}
          
          <input 
            type="text" 
            placeholder="👤 Username" 
            required
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            disabled={loading}
          />
          
          <div style={{ position: "relative" }}>
            <input 
              type={showPassword ? "text" : "password"}
              placeholder="🔒 Password" 
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              disabled={loading}
              style={{ width: "100%" }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1.2rem",
                color: "#667eea"
              }}
              disabled={loading}
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          </div>
          
          <button type="submit" disabled={loading} style={{ marginTop: "20px" }}>
            {loading ? "⏳ Logging in..." : "✨ Login"}
          </button>
        </form>
        
        <p className="auth-link" style={{ marginTop: "20px", fontSize: "0.9rem" }}>
          New user? <Link to="/signup" style={{ color: "#667eea", textDecoration: "none", fontWeight: "bold" }}>Create Account</Link>
        </p>

        <div style={{ marginTop: "25px", paddingTop: "20px", borderTop: "1px solid #e0e0e0", fontSize: "0.85rem", color: "#999" }}>
          <p style={{ margin: "5px 0" }}>Demo Credentials:</p>
          <p style={{ margin: "2px 0" }}>Username: <strong>admin</strong></p>
          <p style={{ margin: "2px 0" }}>Password: Check DB</p>
        </div>
      </div>
    </div>
  );
}
