import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/HostBookings.css';

const HostBookings = () => {
  const { user } = useContext(UserContext);
  const { homestays, bookings, updateBooking } = useContext(DataContext);

  const hostHomestays = homestays.filter(h => h.hostId === user?.id);
  const hostBookings = bookings.filter(b =>
    hostHomestays.some(h => h.id === b.homestayId)
  );

  const handleStatusChange = (id, newStatus) => {
    updateBooking(id, { status: newStatus });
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
    <div className="host-bookings">
      <h1>My Bookings</h1>

      <div className="bookings-summary">
        <div className="summary-item">
          <span>Total: {hostBookings.length}</span>
        </div>
        <div className="summary-item">
          <span>Confirmed: {hostBookings.filter(b => b.status === 'confirmed').length}</span>
        </div>
        <div className="summary-item">
          <span>Pending: {hostBookings.filter(b => b.status === 'pending').length}</span>
        </div>
      </div>

      <div className="bookings-table">
        <table>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Guest Name</th>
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
            {hostBookings.length > 0 ? (
              hostBookings.map((booking) => {
                const nights = Math.ceil(
                  (new Date(booking.checkOut) - new Date(booking.checkIn)) /
                    (1000 * 60 * 60 * 24)
                );
                return (
                  <tr key={booking.id}>
                    <td>#{booking.id}</td>
                    <td>{booking.touristName}</td>
                    <td>{booking.homestayTitle}</td>
                    <td>{new Date(booking.checkIn).toLocaleDateString()}</td>
                    <td>{new Date(booking.checkOut).toLocaleDateString()}</td>
                    <td>{nights}</td>
                    <td>₹{booking.totalPrice}</td>
                    <td>
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleStatusChange(booking.id, e.target.value)
                        }
                        className="status-select"
                        style={{ borderColor: getStatusColor(booking.status) }}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <button className="btn-action view">View Details</button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="9" className="empty-message">No bookings yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HostBookings;
