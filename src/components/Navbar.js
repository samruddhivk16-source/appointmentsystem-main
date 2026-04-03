import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout, bookingMode } = useAuth();
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    setMenuOpen(false);
    navigate("/");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">✦</span>
          <h2>HealthCare Hospital</h2>
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>HOME</Link></li>
          {user ? (
            <li><Link to="/doctors" onClick={() => setMenuOpen(false)}>MY DOCTORS</Link></li>
          ) : (
            <>
              <li><Link to="/doctors" onClick={() => setMenuOpen(false)}>ALL DOCTORS</Link></li>
              {!bookingMode && <li><Link to="/about" onClick={() => setMenuOpen(false)}>ABOUT</Link></li>}
              {!bookingMode && <li><Link to="/contact" onClick={() => setMenuOpen(false)}>CONTACT</Link></li>}
              {bookingMode && <li><Link to="/login" onClick={() => setMenuOpen(false)}>LOGIN</Link></li>}
              {bookingMode && <li><Link to="/register" onClick={() => setMenuOpen(false)}>REGISTER</Link></li>}
            </>
          )}
        </ul>

        {/* Right section */}
        <div className="nav-right">
          {user && user.role === 'admin' && (
            <Link to="/admin-dashboard">
              <button className="admin-btn">Admin Panel</button>
            </Link>
          )}
          {user && (
            <div className="profile">
              <div className="profile-icon" onClick={() => setOpen(!open)}>
                👤
              </div>
              {open && (
                <div className="dropdown">
                  <Link to="/profile" onClick={() => { setOpen(false); setMenuOpen(false); }}><p>My Profile</p></Link>
                  {user.role === 'patient' && <Link to="/patient-dashboard" onClick={() => { setOpen(false); setMenuOpen(false); }}><p>My Appointments</p></Link>}
                  {user.role === 'doctor' && <Link to="/doctor-dashboard" onClick={() => { setOpen(false); setMenuOpen(false); }}><p>My Appointments</p></Link>}
                  <p onClick={handleLogout}>Logout</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hamburger Menu for Mobile */}
        <div className="hamburger" onClick={toggleMenu}>
          <span className={menuOpen ? "bar open" : "bar"}></span>
          <span className={menuOpen ? "bar open" : "bar"}></span>
          <span className={menuOpen ? "bar open" : "bar"}></span>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
