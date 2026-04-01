import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    // In a real app we might show a loader here
    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" />;
    }
    return children;
};
