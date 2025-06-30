import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";

export function PrivateRoute() {
  const { loggedInUser, loading } = useContext(AuthContext);

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (!loggedInUser?.token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
