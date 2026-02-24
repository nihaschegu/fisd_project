import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    window.location.href = '/login';
    return null;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <div className="unauthorized">You don't have permission to access this page</div>;
  }

  return children;
};

export default ProtectedRoute;
