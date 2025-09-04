import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/splash.css';

import logo from '../../assets/Del.png';

const SplashScreen = () => {
  const navigate = useNavigate();
 
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login'); // ✅ redirect to register after splash
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);
 
  return (
    <div className="splash-container">
      <img src={logo} alt="RationX" className="splash-logo" />
      <h1 className="splash-title">Welcome to Niggy</h1>
    </div>
  );
};
 
export default SplashScreen;
 