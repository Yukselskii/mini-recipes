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
    return <Navigate to="/login" replace />;
  }

  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/catalog" replace />;
  }

  return children;
};

