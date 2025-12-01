import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard/analytics" element={<Dashboard />} />
            {/* Add other routes here pointing to Dashboard for now or specific pages */}
            <Route path="/dashboard/*" element={<Dashboard />} />
          </Route>
          <Route path="/" element={<Navigate to="/dashboard/analytics" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
