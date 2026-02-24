import React, { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import '../styles/Admin.css';

const AdminHomestays = () => {
  const { homestays, updateHomestay, deleteHomestay } = useContext(DataContext);
  const [editingId, setEditingId] = useState(null);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this homestay?')) {
      deleteHomestay(id);
    }
  };

  const handleStatusChange = (id, newStatus) => {
    updateHomestay(id, { status: newStatus });
  };

  return (
    <div className="admin-section">
      <h1>Manage Homestays</h1>
      <p className="section-subtitle">Total Homestays: {homestays.length}</p>

      <div className="homestays-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Host</th>
              <th>Location</th>
              <th>Price/Night</th>
              <th>Status</th>
              <th>Rooms</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {homestays.length > 0 ? (
              homestays.map((homestay) => (
                <tr key={homestay.id}>
                  <td>{homestay.title}</td>
                  <td>{homestay.hostName}</td>
                  <td>{homestay.location}</td>
                  <td>₹{homestay.pricePerNight}</td>
                  <td>
                    <select
                      value={homestay.status || 'active'}
                      onChange={(e) =>
                        handleStatusChange(homestay.id, e.target.value)
                      }
                      className="status-select"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="under-review">Under Review</option>
                    </select>
                  </td>
                  <td>{homestay.bedrooms}</td>
                  <td>⭐ {homestay.rating || 0}</td>
                  <td>
                    <button className="btn-action edit">Edit</button>
                    <button
                      className="btn-action delete"
                      onClick={() => handleDelete(homestay.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="empty-message">No homestays found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminHomestays;
