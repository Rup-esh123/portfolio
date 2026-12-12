import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, isAdmin, loading, isConfigured } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0C0E] text-[#F2F1EC] flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#22D3B8] animate-spin mb-3" />
        <p className="text-sm text-slate-400 font-mono">Verifying CMS Admin session...</p>
      </div>
    );
  }

  // If Supabase is not configured yet, redirect to login which displays the Setup Guide
  if (!isConfigured) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Not logged in or not verified as admin
  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

