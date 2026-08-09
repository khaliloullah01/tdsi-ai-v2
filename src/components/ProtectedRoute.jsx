import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, token, loading } = useAuth();

  // Attendre la vérification du token
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    );
  }

  // Rediriger si non connecté
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}