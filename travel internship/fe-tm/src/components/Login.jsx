import React, { useState } from 'react';
import axios from 'axios';
import './AuthModal.css';

const Login = ({ onClose, onLoginSuccess }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/auth/login', formData);

      localStorage.setItem('token', res.data.token);
      // localStorage.setItem('user', JSON.stringify(res.data.user)); // optional

      alert('Login successful! ✅');
      setTimeout(() => {
        setMessage('');
        onLoginSuccess(); // trigger parent app update
      }, 1000); // delay to show success
    } catch (err) {
      console.error('Login error:', err.response?.data || err.message);
      alert('❌ ' + (err.response?.data?.msg || 'Invalid credentials'));
    }
  };

  return (
    <div className="auth-modal">
      <div className="auth-content">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            value={formData.email}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            value={formData.password}
            required
          />
          <button type="submit" className="btn btn-primary">Login</button>
        </form>

        {message && <div className="auth-message">{message}</div>}

        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default Login;
