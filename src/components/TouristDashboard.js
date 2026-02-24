import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/TouristDashboard.css';

const TouristDashboard = () => {
  const { user } = useContext(UserContext);
  const { bookings, homestays } = useContext(DataContext);

  const touristBookings = bookings.filter(b => b.touristId === user?.id);

  const getStats = () => {
    return {
      totalBookings: touristBookings.length,
      confirmedBookings: touristBookings.filter(b => b.status === 'confirmed').length,
      completedBookings: touristBookings.filter(b => b.status === 'completed').length,
      totalSpent: touristBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0),
    };
  };

  const stats = getStats();

  return (
    <div className="tourist-dashboard">
      <h1>My Dashboard</h1>
      <p className="welcome-text">Welcome back, {user?.name}!</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-number">{stats.totalBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Confirmed</h3>
          <p className="stat-number">{stats.confirmedBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{stats.completedBookings}</p>
        </div>

        <div className="stat-card highlight">
          <h3>Total Spent</h3>
          <p className="stat-number">₹{stats.totalSpent.toFixed(2)}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <a href="/homestays" className="action-btn">Search Homestays</a>
          <a href="/tourist/bookings" className="action-btn">My Bookings</a>
          <a href="/attractions" className="action-btn">Explore Attractions</a>
          <a href="/tourist/saved" className="action-btn">Saved Properties</a>
        </div>
      </div>

      <div className="upcoming-bookings">
        <h2>Upcoming Bookings</h2>
        {touristBookings.filter(b => b.status === 'confirmed').length > 0 ? (
          <div className="bookings-list">
            {touristBookings.filter(b => b.status === 'confirmed').map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <p className="booking-homestay">{booking.homestayTitle}</p>
                  <p className="booking-dates">
                    {new Date(booking.checkIn).toLocaleDateString()} -{' '}
                    {new Date(booking.checkOut).toLocaleDateString()}
                  </p>
                  <p className="booking-price">₹{booking.totalPrice}</p>
                </div>
                <div className="booking-action">
                  <a href="/tourist/bookings" className="btn-link">View Details</a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">No confirmed bookings</p>
        )}
      </div>
    </div>
  );
};

export default TouristDashboard;
