import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RotaAdmin() {
  const { ehAdmin } = useAuth();
  if (!ehAdmin) return <Navigate to="/acesso-negado" replace />;
  return <Outlet />;
}
