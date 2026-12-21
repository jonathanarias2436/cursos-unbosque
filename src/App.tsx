import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "./auth/AuthContext";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { ModulePage } from "./pages/ModulePage";

function RutaProtegida({ children }: { children: ReactNode }) {
  const { usuario } = useAuth();
  const ubicacion = useLocation();

  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: ubicacion.pathname }} />;
  }

  return <Layout>{children}</Layout>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <RutaProtegida>
            <ModulePage />
          </RutaProtegida>
        }
      />
      <Route
        path="/:area"
        element={
          <RutaProtegida>
            <ModulePage />
          </RutaProtegida>
        }
      />
      <Route
        path="/:area/:categoria"
        element={
          <RutaProtegida>
            <ModulePage />
          </RutaProtegida>
        }
      />
      <Route
        path="/:area/:categoria/:entrada"
        element={
          <RutaProtegida>
            <ModulePage />
          </RutaProtegida>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
