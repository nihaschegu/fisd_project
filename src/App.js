import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserContext } from './context/UserContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Pages
import Login from './components/Login';
import Register from './components/Register';

// Admin Components
import AdminDashboard from './components/AdminDashboard';
import AdminUsers from './components/AdminUsers';
import AdminHomestays from './components/AdminHomestays';
import AdminBookings from './components/AdminBookings';

// Host Components
import HostDashboard from './components/HostDashboard';
import HostHomestays from './components/HostHomestays';
import HostBookings from './components/HostBookings';
import HostMessages from './components/HostMessages';

// Tourist Components
import TouristDashboard from './components/TouristDashboard';
import TouristBookings from './components/TouristBookings';
import HomestaySearch from './components/HomestaySearch';
import HomestayDetail from './components/HomestayDetail';
import AttractionExplorer from './components/AttractionExplorer';

// Guide Components
import GuideDashboard from './components/GuideDashboard';
import GuideAttractions from './components/GuideAttractions';
import GuideTours from './components/GuideTours';

// Styles
import './styles/Global.css';

const HomePage = () => (
  <div style={{ textAlign: 'center', padding: '60px 20px' }}>
    <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>🏠 Welcome to HomeStay & Tourism</h1>
    <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
      Discover authentic homestays and explore local attractions
    </p>
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
      <a href="/homestays" style={{
        padding: '15px 30px',
        backgroundColor: '#667eea',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px',
        fontWeight: '600',
      }}>
        Search Homestays
      </a>
      <a href="/attractions" style={{
        padding: '15px 30px',
        backgroundColor: '#f5576c',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px',
        fontWeight: '600',
      }}>
        Explore Attractions
      </a>
    </div>
  </div>
);

function App() {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '60px', fontSize: '18px' }}>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes with Layout */}
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />

        {/* Tourist Routes */}
        <Route
          path="/homestays"
          element={
            <Layout>
              <HomestaySearch />
            </Layout>
          }
        />

        <Route
          path="/homestay/:id"
          element={
            <Layout>
              <HomestayDetail />
            </Layout>
          }
        />

        <Route
          path="/attractions"
          element={
            <Layout>
              <AttractionExplorer />
            </Layout>
          }
        />

        <Route
          path="/tourist-dashboard"
          element={
            <ProtectedRoute requiredRole="tourist">
              <Layout>
                <TouristDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/tourist/bookings"
          element={
            <ProtectedRoute requiredRole="tourist">
              <Layout>
                <TouristBookings />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Host Routes */}
        <Route
          path="/host-dashboard"
          element={
            <ProtectedRoute requiredRole="homestay-host">
              <Layout>
                <HostDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/host/homestays"
          element={
            <ProtectedRoute requiredRole="homestay-host">
              <Layout>
                <HostHomestays />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/host/bookings"
          element={
            <ProtectedRoute requiredRole="homestay-host">
              <Layout>
                <HostBookings />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/host/messages"
          element={
            <ProtectedRoute requiredRole="homestay-host">
              <Layout>
                <HostMessages />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute requiredRole="admin">
              <Layout>
                <AdminUsers />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/homestays"
          element={
            <ProtectedRoute requiredRole="admin">
              <Layout>
                <AdminHomestays />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute requiredRole="admin">
              <Layout>
                <AdminBookings />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Local Guide Routes */}
        <Route
          path="/guide-dashboard"
          element={
            <ProtectedRoute requiredRole="local-guide">
              <Layout>
                <GuideDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/guide/attractions"
          element={
            <ProtectedRoute requiredRole="local-guide">
              <Layout>
                <GuideAttractions />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/guide/tours"
          element={
            <ProtectedRoute requiredRole="local-guide">
              <Layout>
                <GuideTours />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
