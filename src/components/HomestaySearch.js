import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import '../styles/HomestaySearch.css';

const HomestaySearch = () => {
  const { homestays } = useContext(DataContext);
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
  });
  const [filteredHomestays, setFilteredHomestays] = useState(homestays);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    applyFilters(newFilters);
  };

  const applyFilters = (filtersToApply) => {
    let results = homestays;

    if (filtersToApply.location) {
      results = results.filter(h =>
        h.location
          .toLowerCase()
          .includes(filtersToApply.location.toLowerCase())
      );
    }

    if (filtersToApply.minPrice) {
      results = results.filter(h => h.pricePerNight >= parseFloat(filtersToApply.minPrice));
    }

    if (filtersToApply.maxPrice) {
      results = results.filter(h => h.pricePerNight <= parseFloat(filtersToApply.maxPrice));
    }

    if (filtersToApply.bedrooms) {
      results = results.filter(h => h.bedrooms >= parseInt(filtersToApply.bedrooms));
    }

    setFilteredHomestays(results);
  };

  return (
    <div className="homestay-search">
      <h1>Find Your Perfect Homestay</h1>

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
          <label htmlFor="minPrice">Min Price (₹):</label>
          <input
            id="minPrice"
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleFilterChange}
            placeholder="0"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="maxPrice">Max Price (₹):</label>
          <input
            id="maxPrice"
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleFilterChange}
            placeholder="1000"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="bedrooms">Min Bedrooms:</label>
          <input
            id="bedrooms"
            type="number"
            name="bedrooms"
            value={filters.bedrooms}
            onChange={handleFilterChange}
            placeholder="1"
          />
        </div>
      </div>

      <div className="results-header">
        <h2>Results ({filteredHomestays.length} found)</h2>
      </div>

      <div className="homestays-grid">
        {filteredHomestays.length > 0 ? (
          filteredHomestays.map((homestay) => (
            <div key={homestay.id} className="homestay-card">
              <div className="card-image">
                <div className="image-placeholder">🏠</div>
                <div className="card-rating">⭐ {homestay.rating || 0}</div>
              </div>

              <div className="card-content">
                <h3>{homestay.title}</h3>
                <p className="location">📍 {homestay.location}</p>
                <p className="description">{homestay.description}</p>

                <div className="details">
                  <span>🛏️ {homestay.bedrooms} beds</span>
                  <span>🚿 {homestay.bathrooms} baths</span>
                </div>

                {homestay.amenities && (
                  <div className="amenities">
                    {homestay.amenities.split(',').slice(0, 3).map((amenity, idx) => (
                      <span key={idx} className="amenity-tag">
                        {amenity.trim()}
                      </span>
                    ))}
                  </div>
                )}

                <div className="card-footer">
                  <p className="price">₹{homestay.pricePerNight}/night</p>
                  <a href={`/homestay/${homestay.id}`} className="btn-primary">
                    View Details
                  </a>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-message">
            <p>No homestays found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomestaySearch;
