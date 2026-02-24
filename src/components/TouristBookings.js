import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/TouristBookings.css';

const TouristBookings = () => {
  const { user } = useContext(UserContext);
  const { bookings, updateBooking, deleteBooking } = useContext(DataContext);

  const touristBookings = bookings.filter(b => b.touristId === user?.id);

  const handleCancel = (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      updateBooking(id, { status: 'cancelled' });
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return '#2ecc71';
      case 'pending': return '#f39c12';
      case 'cancelled': return '#e74c3c';
      case 'completed': return '#3498db';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="tourist-bookings">
      <h1>My Bookings</h1>

      <div className="bookings-summary">
        <div className="summary-item">
          <span>Total: {touristBookings.length}</span>
        </div>
        <div className="summary-item">
          <span>Confirmed: {touristBookings.filter(b => b.status === 'confirmed').length}</span>
        </div>
        <div className="summary-item">
          <span>Completed: {touristBookings.filter(b => b.status === 'completed').length}</span>
        </div>
      </div>

      <div className="bookings-table">
        <table>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Homestay</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Nights</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {touristBookings.length > 0 ? (
              touristBookings.map((booking) => {
                const nights = Math.ceil(
                  (new Date(booking.checkOut) - new Date(booking.checkIn)) /
                    (1000 * 60 * 60 * 24)
                );
                return (
                  <tr key={booking.id}>
                    <td>#{booking.id}</td>
                    <td>{booking.homestayTitle}</td>
                    <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
                    <td>{new Date(booking.checkOut).toLocaleDateString()}</td>
                    <td>{nights}</td>
                    <td>₹{booking.totalPrice}</td>
                    <td>
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(booking.status) }}
                      >
                        {booking.status.toUpperCase()}
                      </span>
                    </td>
                    <td>
                      {booking.status !== 'cancelled' && booking.status !== 'completed' && (
                        <button
                          className="btn-action cancel"
                          onClick={() => handleCancel(booking.id)}
                        >
                          Cancel
                        </button>
                      )}
                      <button className="btn-action view">Details</button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="empty-message">No bookings yet. <a href="/homestays">Search homestays</a></td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TouristBookings;
