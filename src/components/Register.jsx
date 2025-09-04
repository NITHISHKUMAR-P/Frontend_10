import React, { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import axios from "axios";
import "../styles/Form.css";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8081/auth/register", form, {
        headers: {
          "Content-Type": "application/json"
        }
      });
      alert(res.data.message || "Registered successfully");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="form-container">
      <h2 className="form-title">Register for Nwiggy</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      
        <p className="switch-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>

    </div>
  );
}
