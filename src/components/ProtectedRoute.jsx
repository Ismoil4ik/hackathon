import React, { useEffect } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';

const ProtectedRoute = ({ allowedRole }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user && user.usertype !== allowedRole) {
      switch(user.usertype) {
        case 'admin':
          navigate('/admin');
          break;
        case 'user':
          navigate('/users');
          break;
        default:
          navigate('/login');
      }
    }
  }, [user, allowedRole, navigate]);

  if (!user) return <Navigate to="/login" />;

  if (user.usertype !== allowedRole) {
    switch(user.usertype) {
      case 'admin':
        return <Navigate to="/admin" />;
      case 'user':
        return <Navigate to="/users" />;
      default:
        return <Navigate to="/login" />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;