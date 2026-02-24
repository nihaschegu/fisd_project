import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import '../styles/AttractionExplorer.css';

const AttractionExplorer = () => {
  const { attractions } = useContext(DataContext);
  const [filters, setFilters] = useState({
    location: '',
    category: '',
  });
  const [filteredAttractions, setFilteredAttractions] = useState(attractions);

  const categories = [...new Set(attractions.map(a => a.category))].filter(Boolean);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (filtersToApply) => {
    let results = attractions;

    if (filtersToApply.location) {
      results = results.filter(a =>
        a.location
          .toLowerCase()
          .includes(filtersToApply.location.toLowerCase())
      );
    }

    if (filtersToApply.category) {
      results = results.filter(a => a.category === filtersToApply.category);
    }

    setFilteredAttractions(results);
  };

  return (
    <div className="attraction-explorer">
      <h1>Explore Local Attractions</h1>
      <p className="subtitle">Discover amazing places recommended by local guides</p>

      <div className="search-filters">
        <div className="filter-group">
          <label htmlFor="location">Location:</label>
          <input
            id="location"
            type="text"
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
            placeholder="e.g., Paris, Tokyo"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="results-header">
        <h2>Results ({filteredAttractions.length} found)</h2>
      </div>

      <div className="attractions-grid">
        {filteredAttractions.length > 0 ? (
          filteredAttractions.map((attraction) => (
            <div key={attraction.id} className="attraction-card">
              <div className="card-image">
                <div className="image-placeholder">🎯</div>
                <div className="category-tag">{attraction.category}</div>
              </div>

              <div className="card-content">
                <h3>{attraction.name}</h3>
                <p className="location">📍 {attraction.location}</p>
                <p className="description">{attraction.description}</p>

                <div className="attraction-details">
                  {attraction.entryFee && (
                    <span className="detail">💰 Entry: ₹{attraction.entryFee}</span>
                  )}
                  {attraction.hours && (
                    <span className="detail">🕐 {attraction.hours}</span>
                  )}
                </div>

                {attraction.guideName && (
                  <p className="guide-info">👤 Guide: {attraction.guideName}</p>
                )}

                <div className="card-footer">
                  <button className="btn-primary">Learn More</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-message">
            <p>No attractions found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttractionExplorer;
