import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import BookTour from './components/BookTour';
import PackageDetails from './components/PackageDetails';
import Packages from './components/Packages';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import Footer from './components/Footer';
import LoginModal from './components/Login';
import RegisterModal from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('token')) setIsAuthenticated(true);
  }, []);

  const handleLogin = () => setIsLoginOpen(true);
  const handleRegister = () => setIsRegisterOpen(true);
  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    alert('Logged out');
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginOpen(false);
  };

  return (
    <Router>
      <Navbar
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        isAuthenticated={isAuthenticated}
      />

      <Routes>
  <Route
    path="/"
    element={
      <>
        <Home />
        <Packages />
        <Services />
        <Gallery />
        <About />
        <Footer />
      </>
    }
  />
  <Route path="/book-tour" element={<BookTour />} />
  <Route path="/package/:title" element={<PackageDetails />} />
  <Route path="/dashboard" element={<Dashboard />} />
</Routes>

      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {isRegisterOpen && (
        <RegisterModal onClose={() => setIsRegisterOpen(false)} />
      )}
    </Router>
  );
}

export default App;
