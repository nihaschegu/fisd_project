import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/HostHomestays.css';

const HostHomestays = () => {
  const { user } = useContext(UserContext);
  const { homestays, addHomestay, updateHomestay, deleteHomestay } =
    useContext(DataContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    pricePerNight: '',
    bedrooms: '',
    bathrooms: '',
    amenities: '',
  });

  const hostHomestays = homestays.filter(h => h.hostId === user?.id);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addHomestay({
      ...formData,
      hostId: user.id,
      hostName: user.name,
      pricePerNight: parseFloat(formData.pricePerNight),
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseInt(formData.bathrooms),
      status: 'active',
      rating: 0,
      reviews: [],
    });
    setFormData({
      title: '',
      description: '',
      location: '',
      pricePerNight: '',
      bedrooms: '',
      bathrooms: '',
      amenities: '',
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this homestay?')) {
      deleteHomestay(id);
    }
  };

  return (
    <div className="host-homestays">
      <h1>My Homestays</h1>

      <div className="header-actions">
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add New Homestay'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>Add New Homestay</h2>
          <form onSubmit={handleSubmit} className="homestay-form">
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Cozy Cottage by the Beach"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your homestay..."
                rows="4"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="location">Location:</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Country"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="pricePerNight">Price per Night (₹):</label>
                <input
                  id="pricePerNight"
                  type="number"
                  name="pricePerNight"
                  value={formData.pricePerNight}
                  onChange={handleChange}
                  placeholder="100"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="bedrooms">Bedrooms:</label>
                <input
                  id="bedrooms"
                  type="number"
                  name="bedrooms"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  placeholder="2"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="bathrooms">Bathrooms:</label>
                <input
                  id="bathrooms"
                  type="number"
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  placeholder="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="amenities">Amenities (comma-separated):</label>
              <input
                id="amenities"
                type="text"
                name="amenities"
                value={formData.amenities}
                onChange={handleChange}
                placeholder="WiFi, Kitchen, Pool, AC"
              />
            </div>

            <button type="submit" className="btn-submit">
              Add Homestay
            </button>
          </form>
        </div>
      )}

      <div className="homestays-list">
        <h2>My Listings ({hostHomestays.length})</h2>
        {hostHomestays.length > 0 ? (
          <div className="homestays-grid">
            {hostHomestays.map((homestay) => (
              <div key={homestay.id} className="homestay-card">
                <div className="card-header">
                  <h3>{homestay.title}</h3>
                  <span className="status-badge active">{homestay.status}</span>
                </div>

                <div className="card-body">
                  <p className="location">📍 {homestay.location}</p>
                  <p className="price">₹{homestay.pricePerNight}/night</p>
                  <p className="description">{homestay.description}</p>

                  <div className="details">
                    <span className="detail">🛏️ {homestay.bedrooms} beds</span>
                    <span className="detail">🚿 {homestay.bathrooms} baths</span>
                    <span className="detail">⭐ {homestay.rating || 0} rating</span>
                  </div>

                  {homestay.amenities && (
                    <div className="amenities">
                      {homestay.amenities.split(',').map((amenity, idx) => (
                        <span key={idx} className="amenity-tag">
                          {amenity.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card-actions">
                  <button className="btn-action edit">Edit</button>
                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(homestay.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">You haven't listed any homestays yet</p>
        )}
      </div>
    </div>
  );
};

export default HostHomestays;
