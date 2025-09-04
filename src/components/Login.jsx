import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

// import { loginSendOtp } from "../api/authApi";

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState(""); // new state for password
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await axios.post("http://localhost:8081/auth/login", {
      phone,
      password
    });

    const { token, userId, name } = res.data;

    // Store token securely
    localStorage.setItem("rx_token", token);

    alert("Login successful");
    navigate("/home"); // or based on role
  } catch (err) {
    alert(err.response?.data?.error || "Login failed");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="form-container">
      <h2 className="form-title">Login to RationX</h2>

      <form onSubmit={handleSubmit} className="form-box">
        {/* Phone Field */}
        <input
          type="phone"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        {/* Password Field */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Submit Button */}
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Wait a sec...." : "Login"}
        </button>
      </form>

      {/* Switch Link at the bottom */}
      <p className="switch-link">
        Don’t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}
