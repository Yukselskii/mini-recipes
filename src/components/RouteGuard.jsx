import { Navigate } from 'react-router-dom';
import { useAuthContext } from '../hooks/useAuthContext';

export const RouteGuard = ({ children, requireAuth = true }) => {
  const { isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="loading-container">
        <p>Loading...</p>
      </div>
    );
  }

  if (requireAuth && !isAuthenticated) {
    // User must be logged in to access this route
    return <Navigate to="/login" replace />;
  }

  if (!requireAuth && isAuthenticated) {
    // User must be logged out to access this route (login/register pages)
    return <Navigate to="/" replace />;
  }

  return children;
};

