import React, { useState } from 'react';
import axios from 'axios';
import './AuthModal.css';
const Register = ({ onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const handleChange = e => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/auth/register', formData);
      alert('Registration successful!');
      onClose();
    } catch {
      alert('Registration failed');
    }
  };
  return (
    <div className="auth-modal">
      <div className="auth-content">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <button type="submit" className="btn btn-success">Register</button>
        </form>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};
export default Register;
