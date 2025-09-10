import { Navigate } from "react-router-dom";
 import { jwtDecode } from "jwt-decode";


const ProtectedRoute = ({ children }) => {
  const authData = localStorage.getItem("ensulo-auth");
  const parsedAuth = authData ? JSON.parse(authData) : null;
  const token = parsedAuth?.token;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    // Decode the JWT
    const decoded = jwtDecode(token);

    // Check expiration (exp is in seconds, Date.now() in ms)
    if (decoded.exp * 1000 < Date.now()) {
      // Token expired -> clear auth and redirect to login
      localStorage.removeItem("ensulo-auth");
      return <Navigate to="/login" replace />;
    }
  } catch (error) {
    // Invalid token -> clear and redirect
    localStorage.removeItem("ensulo-auth");
    return <Navigate to="/login" replace />;
  }

  // If valid and not expired, allow access
  return children;
};

export default ProtectedRoute;
