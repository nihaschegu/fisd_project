import React, { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DataContext } from '../context/DataContext';
import { UserContext } from '../context/UserContext';
import '../styles/HomestayDetail.css';

const HomestayDetail = () => {
  const { id } = useParams();
  const { homestays, addBooking } = useContext(DataContext);
  const { user } = useContext(UserContext);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');

  const homestay = homestays.find(h => h.id === parseInt(id));

  if (!homestay) {
    return <div className="empty-message">Homestay not found</div>;
  }

  const handleBooking = (e) => {
    e.preventDefault();

    if (!user) {
      setBookingMessage('Please log in to book');
      return;
    }

    if (!checkIn || !checkOut) {
      setBookingMessage('Please select check-in and check-out dates');
      return;
    }

    const nights = Math.ceil(
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
    );

    if (nights <= 0) {
      setBookingMessage('Check-out date must be after check-in date');
      return;
    }

    const totalPrice = nights * homestay.pricePerNight;

    addBooking({
      homestayId: homestay.id,
      homestayTitle: homestay.title,
      touristId: user.id,
      touristName: user.name,
      checkIn,
      checkOut,
      nights,
      totalPrice,
    });

    setBookingMessage('✓ Booking confirmed! Check your bookings dashboard.');
    setCheckIn('');
    setCheckOut('');
  };

  return (
    <div className="homestay-detail">
      <div className="detail-container">
        <div className="detail-image">
          <div className="image-placeholder-large">🏠</div>
        </div>

        <div className="detail-content">
          <h1>{homestay.title}</h1>
          <div className="rating-location">
            <span>⭐ {homestay.rating || 0} rating</span>
            <span>📍 {homestay.location}</span>
          </div>

          <p className="description">{homestay.description}</p>

          <div className="features">
            <div className="feature">
              <span className="icon">🛏️</span>
              <div>
                <p className="feature-title">{homestay.bedrooms} Bedrooms</p>
              </div>
            </div>
            <div className="feature">
              <span className="icon">🚿</span>
              <div>
                <p className="feature-title">{homestay.bathrooms} Bathrooms</p>
              </div>
            </div>
          </div>

          {homestay.amenities && (
            <div className="amenities-section">
              <h3>Amenities</h3>
              <div className="amenities-grid">
                {homestay.amenities.split(',').map((amenity, idx) => (
                  <div key={idx} className="amenity-item">
                    ✓ {amenity.trim()}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="host-info">
            <h3>Host Information</h3>
            <p>Host: {homestay.hostName}</p>
          </div>
        </div>

        <div className="booking-sidebar">
          <div className="price-box">
            <p className="price">₹{homestay.pricePerNight}/night</p>
          </div>

          <form onSubmit={handleBooking} className="booking-form">
            <h3>Book This Homestay</h3>

            <div className="form-group">
              <label htmlFor="checkIn">Check-in:</label>
              <input
                id="checkIn"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="checkOut">Check-out:</label>
              <input
                id="checkOut"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                required
              />
            </div>

            {checkIn && checkOut && (
              <div className="price-summary">
                <p>
                  Nights: {Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))}
                </p>
                <p className="total">
                  Total: ₹{(Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)) * homestay.pricePerNight).toFixed(2)}
                </p>
              </div>
            )}

            {bookingMessage && (
              <div className={`message ${bookingMessage.startsWith('✓') ? 'success' : 'error'}`}>
                {bookingMessage}
              </div>
            )}

            <button type="submit" className="btn-submit">
              Book Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomestayDetail;
