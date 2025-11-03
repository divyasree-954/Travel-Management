import React, { useState } from 'react';
import axios from 'axios'; // <-- ADD THIS
import './Navbar.css';
import Login from './Login';
import Register from './Register';

const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/auth/logout', {}, {
        withCredentials: true, // if you're using cookies for session
      });
      localStorage.removeItem('token'); // clear JWT if stored
      alert('Logged out successfully!');
      // Optionally refresh UI or redirect
      window.location.reload();
    } catch (error) {
      console.error('Logout error:', error.response?.data || error.message);
      alert('Logout failed!');
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg" id="navbar">
        <div className="container">
          <a className="navbar-brand" href="#home" id="logo"><span>T</span>ravel</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
            <span><i className="fa-solid fa-bars"></i></span>
          </button>
          <div className="collapse navbar-collapse" id="mynavbar">
            <ul className="navbar-nav me-auto">
              <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#book">Book</a></li>
              <li className="nav-item"><a className="nav-link" href="#packages">Packages</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#gallary">Gallery</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
            </ul>
            

            <div className="auth-buttons">
              <button className="btn btn-outline-primary me-2" onClick={() => setShowLogin(true)}>Login</button>
              <button className="btn btn-outline-success me-2" onClick={() => setShowRegister(true)}>Register</button>
              <a href="/Dashboard" className="btn btn-info me-2">Dashboard</a>
              <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            
            </div>
          </div>
        </div>
      </nav>

      {showLogin && <Login onClose={() => setShowLogin(false)} />}
      {showRegister && <Register onClose={() => setShowRegister(false)} />}
    </>
  );
};

export default Navbar;

