import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookTour.css';
import bookImage from '../images/book-img.png';

const BookTour = ({ defaultDestination = '' }) => {
  const [formData, setFormData] = useState({
    destination: defaultDestination,
    peopleCount: '',
    arrivalDate: '',
    leavingDate: '',
    userDetails: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    setFormData(prev => ({ ...prev, destination: defaultDestination }));
  }, [defaultDestination]);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/bookings/book', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Booking successful!');
      setFormData({ destination: '', peopleCount: '', arrivalDate: '', leavingDate: '', userDetails: '' });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Booking failed. Please log in.');
    }
  };

  return (
    <section className="book" id="book">
      <div className="container">
        <h1><span>B</span>ook</h1>
        <div className="row">
          <div className="image"><img src={bookImage} alt="Book" /></div>
          <form onSubmit={handleSubmit}>
            <input type="text" name="destination" placeholder="Where To" value={formData.destination} onChange={handleChange} required />
            <input type="number" name="peopleCount" placeholder="How Many" value={formData.peopleCount} onChange={handleChange} required />
            <input type="date" name="arrivalDate" value={formData.arrivalDate} onChange={handleChange} required />
            <input type="date" name="leavingDate" value={formData.leavingDate} onChange={handleChange} required />
            <textarea name="userDetails" rows="5" placeholder="Enter Your Name & Details" value={formData.userDetails} onChange={handleChange} required></textarea>
            <input type="submit" value="Book Now" />
          </form>
          {message && <p className="message">{message}</p>}
        </div>
      </div>
    </section>
  );
};

export default BookTour;
