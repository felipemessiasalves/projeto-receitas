import { Route, Routes } from "react-router-dom";
import RotaPrivada from "./routes/RotaPrivada";
import RotaAdmin from "./routes/RotaAdmin";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Receitas from "./pages/Receitas";
import ReceitaDetalhe from "./pages/ReceitaDetalhe";
import ReceitaFormPage from "./pages/ReceitaFormPage";
import MinhasReceitas from "./pages/MinhasReceitas";
import AcessoNegado from "./pages/AcessoNegado";
import NaoEncontrado from "./pages/NaoEncontrado";
import AdminPainel from "./pages/admin/AdminPainel";
import AdminReceitas from "./pages/admin/AdminReceitas";
import AdminAvaliacoes from "./pages/admin/AdminAvaliacoes";
import AdminCategorias from "./pages/admin/AdminCategorias";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      <Route element={<RotaPrivada />}>
        <Route element={<Layout />}>
          <Route index element={<Receitas />} />
          <Route path="receitas/nova" element={<ReceitaFormPage />} />
          <Route path="receitas/:idReceita" element={<ReceitaDetalhe />} />
          <Route
            path="receitas/:idReceita/editar"
            element={<ReceitaFormPage />}
          />
          <Route path="minhas-receitas" element={<MinhasReceitas />} />
          <Route path="acesso-negado" element={<AcessoNegado />} />

          <Route element={<RotaAdmin />}>
            <Route path="admin" element={<AdminPainel />} />
            <Route path="admin/receitas" element={<AdminReceitas />} />
            <Route path="admin/avaliacoes" element={<AdminAvaliacoes />} />
            <Route path="admin/categorias" element={<AdminCategorias />} />
          </Route>

          <Route path="*" element={<NaoEncontrado />} />
        </Route>
      </Route>
    </Routes>
  );
}
