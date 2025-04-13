import React, { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { verifyToken } from '../services/authService';

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null); // null indicates loading state initially
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        console.log('No token found, redirecting to login.');
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      try {
        console.log('Verifying token...');
        const isValid = await verifyToken(token);
        if (isValid) {
          console.log('Token verified successfully.');
          setIsAuthenticated(true);
        } else {
          console.log('Token verification failed, removing token and redirecting.');
          localStorage.removeItem('authToken'); // Remove invalid token
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Error during token verification:', error);
        localStorage.removeItem('authToken'); // Remove token on error too
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []); // Empty dependency array ensures this runs only once on mount

  if (isLoading) {
    // Optional: Render a loading spinner or message
    return <div className="flex justify-center items-center h-screen"><p className="text-xl text-gray-400">Проверка авторизации...</p></div>;
  }

  // If authenticated, render the child route (AdminPanel via Outlet)
  // If not authenticated, redirect to login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;