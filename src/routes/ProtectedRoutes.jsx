import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Contexts/AuthContext';

const ProtectedRoute = () => {
  // Replace with your actual auth logic (e.g., checking localStorage or React Context)
  let { user } = useAuth();
  console.log('user ', user);
  if (!user) {
    // Redirect them to the login page if not authenticated
    return <Navigate to='/login' replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
