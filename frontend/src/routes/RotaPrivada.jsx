import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Carregando from "../components/Carregando";

export default function RotaPrivada() {
  const { sessao, perfil, carregando, erroPerfil } = useAuth();
  const local = useLocation();

  if (carregando) return <Carregando texto="Verificando seu acesso…" tela />;
  if (!sessao)
    return <Navigate to="/login" replace state={{ de: local.pathname }} />;
  if (!perfil || erroPerfil) return <Navigate to="/login" replace />;
  return <Outlet />;
}
