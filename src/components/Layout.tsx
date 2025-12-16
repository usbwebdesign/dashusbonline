import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import LogoutPopup from "./LogoutPopup";
import Header from "./Header";
import styles from "./Layout.module.css";
import { useAutoLogout } from "@/hooks/useAutoLogout";

const Layout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  const user = { name: "Usuario", surname: "Invitado" };

  // Solo dejamos lo necesario: título dinámico
  const [pageTitle, setPageTitle] = useState("Bienvenido Usuario");

  const handleSectionChange = (section: string) => {
    setPageTitle(section === "Inicio" ? "Bienvenido Usuario" : section);
  };

  const { sessionExpired, confirmLogout } = useAutoLogout(15);

  return (
    <div className={styles.layout}>
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        user={user}
        onSectionChange={handleSectionChange}
      />

      <div className={styles.main}>
        <Header toggleSidebar={toggleSidebar} pageTitle={pageTitle} />

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>

      <LogoutPopup visible={sessionExpired} onConfirm={confirmLogout} />
    </div>
  );
};

export default Layout;
