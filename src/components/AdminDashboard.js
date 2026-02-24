import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import '../styles/Admin.css';

const AdminDashboard = () => {
  const { users, homestays, bookings, attractions } = useContext(DataContext);

  const getTotalRevenue = () => {
    return bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  };

  const getStats = () => {
    return {
      totalUsers: users.length,
      totalHomestays: homestays.length,
      totalBookings: bookings.length,
      totalAttractions: attractions.length,
      revenue: getTotalRevenue(),
      confirmedBookings: bookings.filter(b => b.status === 'confirmed').length,
      pendingBookings: bookings.filter(b => b.status === 'pending').length,
    };
  };

  const stats = getStats();

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p className="stat-number">{stats.totalUsers}</p>
        </div>

        <div className="stat-card">
          <h3>Total Homestays</h3>
          <p className="stat-number">{stats.totalHomestays}</p>
        </div>

        <div className="stat-card">
          <h3>Total Bookings</h3>
          <p className="stat-number">{stats.totalBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Total Attractions</h3>
          <p className="stat-number">{stats.totalAttractions}</p>
        </div>

        <div className="stat-card highlight">
          <h3>Total Revenue</h3>
          <p className="stat-number">₹{stats.revenue.toFixed(2)}</p>
        </div>

        <div className="stat-card">
          <h3>Confirmed Bookings</h3>
          <p className="stat-number">{stats.confirmedBookings}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Bookings</h3>
          <p className="stat-number">{stats.pendingBookings}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <a href="/admin/users" className="action-btn">Manage Users</a>
          <a href="/admin/homestays" className="action-btn">Manage Homestays</a>
          <a href="/admin/bookings" className="action-btn">Manage Bookings</a>
          <a href="/admin/attractions" className="action-btn">Manage Attractions</a>
          <a href="/admin/reports" className="action-btn">View Reports</a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
