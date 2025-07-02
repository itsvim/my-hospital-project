// src/Pages/LandingPage.js
import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom"; // ✅ Import this!
import simg from "../assets/simg.png";

const LandingPage = () => {
  const navigate = useNavigate(); // ✅ Required for button navigation

  return (
    <div className="landing-container">
      <nav className="navbar">
        <div className="header-left">
                
                <img
                  src="/mlogo.png"
                  alt="Logo"
                  className="logo-img"
                  draggable={false}
                />
              </div>
        
        <ul className="nav-links">
          <li>Home</li>
          <li>About Us</li>
          <li>Services</li>
          <li>Dashboard</li>
          <li>Photos</li>
          <li>Blog</li>
        </ul>
        <div className="nav-buttons">
          {/* ✅ These buttons will navigate to pages */}
          <button className="register-btn" onClick={() => navigate("/signup")}>Register</button>
          <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
        </div>
      </nav>

      <div className="hero-section">
        <div className="hero-left">
          <h1>Connecting Hospitals with<br />AI to 
          
          
          .</h1>
          <p> Transforming public healthcare with intelligent technology. From doctor-nurse tracking to emergency alerts, we’re building a real-time connected health system for every district.</p>
          <div className="hero-buttons">
            <button className="start-btn">Learn More</button>
            
          </div>
        </div>
        <div className="hero-right">
          <img src={simg} alt="Reading Student" className="hero-image" />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
