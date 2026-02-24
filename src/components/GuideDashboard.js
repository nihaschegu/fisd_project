import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { DataContext } from '../context/DataContext';
import '../styles/GuideDashboard.css';

const GuideDashboard = () => {
  const { user } = useContext(UserContext);
  const { attractions, tours } = useContext(DataContext);

  const guideAttractions = attractions.filter(a => a.guideId === user?.id);
  const guideTours = tours.filter(t => t.guideId === user?.id);

  const getStats = () => {
    return {
      totalAttractions: guideAttractions.length,
      totalTours: guideTours.length,
      totalRecommendations: guideAttractions.length,
    };
  };

  const stats = getStats();

  return (
    <div className="guide-dashboard">
      <h1>Local Guide Dashboard</h1>
      <p className="welcome-text">Welcome back, {user?.name}!</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Attractions Listed</h3>
          <p className="stat-number">{stats.totalAttractions}</p>
        </div>

        <div className="stat-card">
          <h3>Tours Offered</h3>
          <p className="stat-number">{stats.totalTours}</p>
        </div>

        <div className="stat-card">
          <h3>Recommendations</h3>
          <p className="stat-number">{stats.totalRecommendations}</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <a href="/guide/attractions" className="action-btn">My Attractions</a>
          <a href="/guide/attractions/new" className="action-btn">Add Attraction</a>
          <a href="/guide/tours" className="action-btn">My Tours</a>
          <a href="/guide/tours/new" className="action-btn">Create Tour</a>
          <a href="/guide/reviews" className="action-btn">View Reviews</a>
        </div>
      </div>

      <div className="recent-listings">
        <h2>Recently Added</h2>
        {guideAttractions.length > 0 ? (
          <div className="listings-list">
            {guideAttractions.slice(0, 3).map((attraction) => (
              <div key={attraction.id} className="listing-item">
                <div className="item-info">
                  <p className="item-name">{attraction.name}</p>
                  <p className="item-location">📍 {attraction.location}</p>
                  <p className="item-category">{attraction.category}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-message">No attractions listed yet</p>
        )}
      </div>
    </div>
  );
};

export default GuideDashboard;
