  import React, { useEffect, useState } from 'react';
  import axios from 'axios';
  import './Dashboard.css';

  const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
      const fetchData = async () => {
        try {
          const token = localStorage.getItem('token');
          const resUsers = await axios.get('http://localhost:5000/admin/users', {
            headers: { Authorization: `Bearer ${token}` }
          });
          const resBookings = await axios.get('http://localhost:5000/admin/bookings', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUsers(resUsers.data);
          setBookings(resBookings.data);
        } catch (error) {
          console.error('Dashboard load error:', error.message);
          alert('Failed to load dashboard data.');
        }
      };

      fetchData();
    }, []);

    return (
      <div className="dashboard">
        <h2>Admin Dashboard</h2>

        <section>
          <h3>Registered Users</h3>
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th></tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={i}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
    <h3>Bookings</h3>
    <table>
      <thead>
        <tr>
          <th>User Name</th>
          <th>Email</th>
          <th>Destination</th>
          <th>People</th>
          <th>Arrival</th>
          <th>Leaving</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        {bookings.map((booking, i) => (
          <tr key={i}>
            <td>{booking.user?.name}</td>
            <td>{booking.user?.email}</td>
            <td>{booking.destination}</td>
            <td>{booking.peopleCount}</td>
            <td>{new Date(booking.arrivalDate).toLocaleDateString()}</td>
            <td>{new Date(booking.leavingDate).toLocaleDateString()}</td>
            <td>{booking.userDetails}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </section>

      </div>
    );
  };

  export default Dashboard;
