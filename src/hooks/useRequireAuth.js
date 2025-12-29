import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

/**
 * Hook to require authentication for specific actions
 * Redirects to login if user is not authenticated
 */
export const useRequireAuth = () => {
  const navigate = useNavigate();

  const requireAuth = (callback) => {
    return () => {
      if (!isAuthenticated()) {
        navigate('/login', { 
          state: { 
            from: window.location.pathname,
            message: 'Please sign in to continue'
          } 
        });
        return;
      }
      callback();
    };
  };

  return { requireAuth };
};

