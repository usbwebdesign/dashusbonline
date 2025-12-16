import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import ListaAlumnos from "./components/ListaAlumnos";
import PerfilAlumno from "./components/PerfilAlumno";
import Administracion from "./components/sections/Administracion";
import Configuracion from "./components/sections/Configuracion";
import TicketModule from "./components/sections/TicketModule"; // <-- Importamos TicketModule

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <div>Cargando...</div>;

  if (!session) return <Navigate to="/login" replace />;

  return <>{children}</>;
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* RUTAS INTERNAS PROTEGIDAS */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Vistas principales */}
          <Route path="administracion" element={<Administracion />} />
          <Route path="configuracion" element={<Configuracion />} />

          {/* Alumnos */}
          <Route path="lista-alumnos" element={<ListaAlumnos />} />
          <Route path="perfil/:id" element={<PerfilAlumno />} />

          {/* Tickets */}
          <Route path="reportes" element={<TicketModule />} />  {/* <-- Nueva ruta */}
        </Route>

        {/* RUTA CATCH-ALL */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
