import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/GuideTours.css';

const GuideTours = () => {
  const { user } = useContext(UserContext);
  const { tours, addTour, updateTour, deleteTour } = useContext(DataContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    duration: '',
    price: '',
    maxParticipants: '',
    startDate: '',
  });

  const guideTours = tours.filter(t => t.guideId === user?.id);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTour({
      ...formData,
      guideId: user.id,
      guideName: user.name,
      price: parseFloat(formData.price),
      maxParticipants: parseInt(formData.maxParticipants),
      status: 'available',
    });
    setFormData({
      title: '',
      description: '',
      location: '',
      duration: '',
      price: '',
      maxParticipants: '',
      startDate: '',
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      deleteTour(id);
    }
  };

  return (
    <div className="guide-tours">
      <h1>Manage Tours</h1>

      <div className="header-actions">
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Create New Tour'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>Create New Tour</h2>
          <form onSubmit={handleSubmit} className="tour-form">
            <div className="form-group">
              <label htmlFor="title">Tour Title:</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Paris City Walking Tour"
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
                placeholder="Describe your tour..."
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
                <label htmlFor="duration">Duration (hours):</label>
                <input
                  id="duration"
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="3"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price per Person (₹):</label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="50"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="maxParticipants">Max Participants:</label>
                <input
                  id="maxParticipants"
                  type="number"
                  name="maxParticipants"
                  value={formData.maxParticipants}
                  onChange={handleChange}
                  placeholder="10"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="startDate">Start Date:</label>
              <input
                id="startDate"
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn-submit">
              Create Tour
            </button>
          </form>
        </div>
      )}

      <div className="tours-list">
        <h2>My Tours ({guideTours.length})</h2>
        {guideTours.length > 0 ? (
          <div className="tours-grid">
            {guideTours.map((tour) => (
              <div key={tour.id} className="tour-card">
                <div className="card-header">
                  <h3>{tour.title}</h3>
                  <span className="status-badge">{tour.status}</span>
                </div>

                <div className="card-body">
                  <p className="location">📍 {tour.location}</p>
                  <p className="description">{tour.description}</p>

                  <div className="tour-details">
                    <span className="detail">⏱️ {tour.duration}h</span>
                    <span className="detail">💰 ₹{tour.price}/person</span>
                    <span className="detail">👥 Max {tour.maxParticipants}</span>
                    <span className="detail">📅 {new Date(tour.startDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="card-actions">
                  <button className="btn-action edit">Edit</button>
                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(tour.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">You haven't created any tours yet</p>
        )}
      </div>
    </div>
  );
};

export default GuideTours;
