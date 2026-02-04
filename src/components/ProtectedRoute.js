import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = localStorage.getItem("user");

  if (!isLoggedIn || !user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;