import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuthStore from '../context/authStore';

export const ProtectedRoute = ({ children }) => {
  const { token, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F6F4EF]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#E2DED4] border-b-[#A88B52]"></div>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
