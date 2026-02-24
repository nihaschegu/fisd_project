import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/HostDashboard.css';

const HostDashboard = () => {
  const { user } = useContext(UserContext);
  const { homestays, bookings } = useContext(DataContext);

  const hostHomestays = homestays.filter(h => h.hostId === user?.id);
  const hostBookings = bookings.filter(b =>
    hostHomestays.some(h => h.id === b.homestayId)
  );

  const getStats = () => {
    return {
      totalHomestays: hostHomestays.length,
      totalBookings: hostBookings.length,
      revenue: hostBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0),
      confirmedBookings: hostBookings.filter(b => b.status === 'confirmed').length,
      occupiedRooms: hostBookings.filter(b => b.status === 'confirmed').length,
    };
  };

  const stats = getStats();

  return (
    <div className="host-dashboard">
      <h1>Host Dashboard</h1>
      <p className="welcome-text">Welcome back, {user?.name}!</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>My Homestays</h3>
          <p className="stat-number">{stats.totalHomestays}</p>
        </div>

        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-number">{stats.totalBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Confirmed Bookings</h3>
          <p className="stat-number">{stats.confirmedBookings}</p>
        </div>

        <div className="stat-card highlight">
          <h3>Revenue</h3>
          <p className="stat-number">₹{stats.revenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <a href="/host/homestays" className="action-btn">My Homestays</a>
          <a href="/host/homestays/new" className="action-btn">Add New Homestay</a>
          <a href="/host/bookings" className="action-btn">View Bookings</a>
          <a href="/host/messages" className="action-btn">Messages</a>
          <a href="/host/analytics" className="action-btn">Analytics</a>
        </div>
      </div>

      <div className="recent-bookings">
        <h2>Recent Bookings</h2>
        {hostBookings.slice(0, 5).length > 0 ? (
          <div className="bookings-list">
            {hostBookings.slice(0, 5).map((booking) => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <p className="booking-guest">{booking.touristName}</p>
                  <p className="booking-dates">
                    {new Date(booking.checkIn).toLocaleDateString()} -{' '}
                    {new Date(booking.checkOut).toLocaleDateString()}
                  </p>
                </div>
                <div className="booking-status">
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">No bookings yet</p>
        )}
      </div>
    </div>
  );
};

export default HostDashboard;
