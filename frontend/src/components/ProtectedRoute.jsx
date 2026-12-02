// src/components/ProtectedRoute.jsx
// Wraps any page that requires login.
// If not logged in → sends user to /auth and remembers where they came from.
// After login, AuthPage reads "from" and redirects back automatically.

import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Save the page they tried to visit so we can return them after login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}
