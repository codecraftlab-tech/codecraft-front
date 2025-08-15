import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { Loading } from '../Loading/Loading';

export function PrivateRoute() {
  const { loggedInUser, loading } = useContext(AuthContext);

  if (loading) {
    return <Loading color="#39BFA7" />;
  }

  if (!loggedInUser?.token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
