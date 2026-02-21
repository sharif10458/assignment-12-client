import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useAdmin from "../hooks/useAdmin";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const isAdmin = useAdmin();

  if (loading) return <div style={{ textAlign: "center", padding: "50px" }}>Loading...</div>;
  if (!user || !isAdmin) return <Navigate to="/" replace />;

  return children;
};

export default AdminRoute;