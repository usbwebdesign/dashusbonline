import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./ListaAlumnos.module.css";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

interface Usuario {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  roles: string[];
  organization_name: string;
}

// 🔵 TRADUCCIONES
const traduccionesRoles: Record<string, string> = {
  Student: "Estudiante",
  Teacher: "Docente",
  Administrator: "Administrador",
  "Super admin": "Administrador",
};

const ListaUsuarios: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [buscar, setBuscar] = useState("");

  const [filtro, setFiltro] =
    useState<"todos" | "estudiantes" | "docentes" | "administradores">("todos");

  const [pagina, setPagina] = useState(1);
  const usuariosPorPagina = 5;

  // 🔵 Estado para buscador estilo iOS
  const [searchOpen, setSearchOpen] = useState(false);

  // 🔵 Referencia para detectar clic fuera
  const searchRef = useRef<HTMLDivElement>(null);

  // Cargar API
  useEffect(() => {
    fetch("https://usbonlinegest.onrender.com/api/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error("Error al cargar JSON:", err));
  }, []);

  // 🔵 FILTRO POR NOMBRE + ROL
  const usuariosFiltrados = usuarios.filter((u) => {
    const nombreCompleto = `${u.first_name} ${u.last_name}`.toLowerCase();
    const coincideBusqueda = nombreCompleto.includes(buscar.toLowerCase());

    const roles = u.roles || [];

    const coincideFiltro =
      filtro === "todos"
        ? true
        : filtro === "estudiantes"
        ? roles.includes("Student")
        : filtro === "docentes"
        ? roles.includes("Teacher")
        : roles.includes("Administrator") || roles.includes("Super admin");

    return coincideBusqueda && coincideFiltro;
  });

  // 🔵 PAGINACIÓN
  const indiceUltimo = pagina * usuariosPorPagina;
  const indicePrimero = indiceUltimo - usuariosPorPagina;
  const usuariosActuales = usuariosFiltrados.slice(indicePrimero, indiceUltimo);

  const totalPaginas = Math.ceil(usuariosFiltrados.length / usuariosPorPagina);

  useEffect(() => {
    setPagina(1);
  }, [buscar, filtro]);

  // 🔵 Manejo del campo buscar
  const handleChangeBuscar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBuscar(value);

    if (value.trim() === "") setSearchOpen(false);
    else setSearchOpen(true);
  };

  // 🔵 Detectar clic fuera para cerrar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={styles.pageBg}>
      {/* 🔵 FILA SUPERIOR */}
      <div className={styles.topRow}>
        {/* 🔵 BUSCADOR */}
        <div className={styles.searchWrapper} ref={searchRef}>
          {!searchOpen && (
            <Search
              className={styles.searchIconStatic}
              size={20}
              strokeWidth={2}
              onClick={() => setSearchOpen(true)}
            />
          )}

          <input
            type="text"
            placeholder="Buscar por nombre..."
            className={`${styles.searchInput} ${searchOpen ? styles.open : ""}`}
            value={buscar}
            onChange={handleChangeBuscar}
          />
        </div>

        {/* 🔵 FILTROS */}
        <div className={styles.filterButtons}>
          <button
            onClick={() => setFiltro("todos")}
            className={filtro === "todos" ? styles.activeButton : styles.buttonfltr}
          >
            Todo
          </button>

          <button
            onClick={() => setFiltro("estudiantes")}
            className={filtro === "estudiantes" ? styles.activeButton : styles.buttonfltr}
          >
            Estudiantes
          </button>

          <button
            onClick={() => setFiltro("docentes")}
            className={filtro === "docentes" ? styles.activeButton : styles.buttonfltr}
          >
            Docentes
          </button>

          <button
            onClick={() => setFiltro("administradores")}
            className={filtro === "administradores" ? styles.activeButton : styles.buttonfltr}
          >
            Admin
          </button>
        </div>
      </div>
      {/* FIN FILA SUPERIOR */}

      {/* 🔵 CONTENEDOR PRINCIPAL */}
      <div className={styles.container}>

        {/* WRAPPER PARA LÍNEAS VERTICALES CONTINUAS */}
        <div className={styles.listWrapper}>
          <div className={styles.headerRow}>
            <span>Nombre</span>
            <span>Rol</span>
            <span>Estado</span>
          </div>

          <ul className={styles.list}>
            {usuariosActuales.map((user) => (
              <li key={user.id} className={styles.listItem}>
                <Link to={`/perfil/${user.id}`}>
                  <div className={styles.ContNombre}>
                    <div className={styles.NombrePerfil}>
                      <span>
                        {user.first_name} {user.last_name}
                      </span>
                      <span className={styles.NombreDoctorado}>
                        {user.organization_name}
                      </span>
                    </div>
                  </div>
                </Link>

                <div>
                  <span className={styles.TexRoles}>
                    {user.roles
                      .map((rol) => traduccionesRoles[rol] || rol)
                      .join(", ")}
                  </span>
                </div>

                <div></div>
              </li>
            ))}
          </ul>
        </div>

        {/* PAGINACIÓN */}
        <div className={styles.paginacion}>
          <div className={styles.buttons}>
            <button
              onClick={() => setPagina(pagina - 1)}
              disabled={pagina === 1}
              className={styles.button}
            >
              <ChevronLeft size={18} strokeWidth={2} />
            </button>

            <span className={styles.numeracion}>
              {pagina} de {totalPaginas}
            </span>

            <button
              onClick={() => setPagina(pagina + 1)}
              disabled={pagina === totalPaginas}
              className={styles.button}
            >
              <ChevronRight size={18} strokeWidth={2} />
            </button>
          </div>
        </div>

      </div>
      {/* FIN CONTENEDOR */}
    </div>
  );
};

export default ListaUsuarios;
