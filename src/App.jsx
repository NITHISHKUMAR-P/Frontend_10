import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/add_ons/SplashScreen";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
import Restaurant from "./components/Restaurant";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Pages (No Navbar) */}
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={<Home />} />
        <Route path="/restaurant" element={<Restaurant />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}