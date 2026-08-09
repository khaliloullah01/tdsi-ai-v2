import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login        from './pages/Login';
import Register     from './pages/Register';
import Home         from './pages/Home';
import Bibliotheque from './pages/Bibliotheque';
import MesCours     from './pages/MesCours';
import Chatbot      from './pages/Chatbot';
import Historique   from './pages/Historique';
import Programme    from './pages/Programme';
import Admin        from './pages/Admin';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Routes publiques */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Routes protégées */}
          <Route path="/home" element={
            <ProtectedRoute><Home /></ProtectedRoute>
          } />
          <Route path="/bibliotheque" element={
            <ProtectedRoute><Bibliotheque /></ProtectedRoute>
          } />
          <Route path="/mes-cours" element={
            <ProtectedRoute><MesCours /></ProtectedRoute>
          } />
          <Route path="/chatbot" element={
            <ProtectedRoute><Chatbot /></ProtectedRoute>
          } />
          <Route path="/historique" element={
            <ProtectedRoute><Historique /></ProtectedRoute>
          } />
          <Route path="/programme" element={
            <ProtectedRoute><Programme /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute><Admin /></ProtectedRoute>
          } />

          {/* Redirections */}
          <Route path="/"  element={<Navigate to="/login" replace />} />
          <Route path="*"  element={<Navigate to="/login" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;