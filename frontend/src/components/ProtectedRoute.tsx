import React, { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { verifyToken } from '../services/authService';

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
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
          localStorage.removeItem('authToken');
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Error during token verification:', error);
        localStorage.removeItem('authToken');
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><p className="text-xl text-gray-400">Проверка авторизации...</p></div>;
  }
  
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;