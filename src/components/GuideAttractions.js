import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/GuideAttractions.css';

const GuideAttractions = () => {
  const { user } = useContext(UserContext);
  const { attractions, addAttraction, updateAttraction, deleteAttraction } =
    useContext(DataContext);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    category: '',
    entryFee: '',
    hours: '',
  });

  const guideAttractions = attractions.filter(a => a.guideId === user?.id);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addAttraction({
      ...formData,
      guideId: user.id,
      guideName: user.name,
      entryFee: formData.entryFee ? parseFloat(formData.entryFee) : null,
    });
    setFormData({
      name: '',
      description: '',
      location: '',
      category: '',
      entryFee: '',
      hours: '',
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this attraction?')) {
      deleteAttraction(id);
    }
  };

  return (
    <div className="guide-attractions">
      <h1>Manage Attractions</h1>

      <div className="header-actions">
        <button
          className="btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancel' : '+ Add New Attraction'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h2>Add New Attraction</h2>
          <form onSubmit={handleSubmit} className="attraction-form">
            <div className="form-group">
              <label htmlFor="name">Attraction Name:</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Eiffel Tower"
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
                placeholder="Describe this attraction..."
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
                <label htmlFor="category">Category:</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Museum">Museum</option>
                  <option value="Monument">Monument</option>
                  <option value="Nature">Nature</option>
                  <option value="Restaurant">Restaurant</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Beach">Beach</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="entryFee">Entry Fee (₹):</label>
                <input
                  id="entryFee"
                  type="number"
                  name="entryFee"
                  value={formData.entryFee}
                  onChange={handleChange}
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="hours">Hours:</label>
                <input
                  id="hours"
                  type="text"
                  name="hours"
                  value={formData.hours}
                  onChange={handleChange}
                  placeholder="9:00 AM - 6:00 PM"
                />
              </div>
            </div>

            <button type="submit" className="btn-submit">
              Add Attraction
            </button>
          </form>
        </div>
      )}

      <div className="attractions-list">
        <h2>My Listings ({guideAttractions.length})</h2>
        {guideAttractions.length > 0 ? (
          <div className="attractions-grid">
            {guideAttractions.map((attraction) => (
              <div key={attraction.id} className="attraction-card">
                <div className="card-header">
                  <h3>{attraction.name}</h3>
                  <span className="category-badge">{attraction.category}</span>
                </div>

                <div className="card-body">
                  <p className="location">📍 {attraction.location}</p>
                  <p className="description">{attraction.description}</p>

                  <div className="details">
                    {attraction.entryFee && (
                      <span className="detail">💰 Entry: ₹{attraction.entryFee}</span>
                    )}
                    {attraction.hours && (
                      <span className="detail">🕐 {attraction.hours}</span>
                    )}
                  </div>
                </div>

                <div className="card-actions">
                  <button className="btn-action edit">Edit</button>
                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(attraction.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">You haven't listed any attractions yet</p>
        )}
      </div>
    </div>
  );
};

export default GuideAttractions;
