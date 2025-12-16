import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styles from "./BuscadorUsuarios.module.css";
import { Search } from "lucide-react";

interface Usuario {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  roles: string[];
  organization_name: string;
}

// 🔵 DICCIONARIO DE TRADUCCIONES
const traduccionesRoles: Record<string, string> = {
  "Student": "Estudiante",
  "Teacher": "Docente",
  "Administrator": "Administrador",
  "Super admin": "Administrador",
};

const ListaUsuarios: React.FC = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [buscar, setBuscar] = useState("");
  const [filtro, setFiltro] =
    useState<"todos" | "estudiantes" | "docentes" | "administradores">("todos");

  const [pagina, setPagina] = useState(1);
  const usuariosPorPagina = 10;

  // Cargar usuarios desde API
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsuarios(data))
      .catch((err) => console.error("Error al cargar JSON:", err));
  }, []);

  // FILTRO POR NOMBRE + ROL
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

  // PAGINACIÓN
  const indiceUltimo = pagina * usuariosPorPagina;
  const indicePrimero = indiceUltimo - usuariosPorPagina;
  const usuariosActuales = usuariosFiltrados.slice(indicePrimero, indiceUltimo);

  const totalPaginas = Math.ceil(usuariosFiltrados.length / usuariosPorPagina);

  useEffect(() => {
    setPagina(1);
  }, [buscar, filtro]);

  return (
    <div className={styles.pageBg}>
      <div className={styles.container}>
        <h2 className={styles.title}>Buscar Usuarios</h2>

        {/* BUSCADOR */}
        <div className={styles.searchWrapper}>
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Buscar por nombre..."
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />
          <Search className={styles.searchIcon} size={20} />
        </div>

        {/* BOTONES DE FILTRO */}
        <div className={styles.filterButtons}>
          <button
            onClick={() => setFiltro("estudiantes")}
            className={filtro === "estudiantes" ? styles.activeButton : styles.button}
          >
            Estudiantes
          </button>

          <button
            onClick={() => setFiltro("docentes")}
            className={filtro === "docentes" ? styles.activeButton : styles.button}
          >
            Docentes
          </button>

          <button
            onClick={() => setFiltro("administradores")}
            className={filtro === "administradores" ? styles.activeButton : styles.button}
          >
            Administradores
          </button>

          <button
            onClick={() => setFiltro("todos")}
            className={filtro === "todos" ? styles.activeButton : styles.button}
          >
            Todos
          </button>
        </div>


{/* 🔵 ENCABEZADOS */}
<div className={styles.headerRow}>
  <span>Nombre</span>
  <span>Rol</span>
  <span>Estado</span>
</div>


        {/* LISTA FILTRADA */}
        <ul className={styles.list}>
          {usuariosActuales.map((user) => (
          <li key={user.id} className={styles.listItem}>
               <Link to={`/perfil/${user.id}`}>
                 <div className={styles.ContNombre}>
                    
                <div className={styles.icnPerfil}>
                  {user.first_name.charAt(0)}
                  {user.last_name.charAt(0)}
                </div>

                <div className={styles.NombrePerfil}>
               <span>{user.first_name} {user.last_name}</span> 
                 <span className={styles.NombreDoctorado}>{user.organization_name}</span> 
                </div>
                 
              </div></Link> 

              {/* 🔵 ROLES TRADUCIDOS */}
              <div>
               <span className={styles.TexRoles}>{user.roles
                  .map((rol) => traduccionesRoles[rol] || rol)
                  .join(", ")}</span>
              </div>

              
            </li>
          ))}
        </ul>

        {/* PAGINACIÓN */}
        <div className={styles.buttons}>
          <button
            onClick={() => setPagina(pagina - 1)}
            disabled={pagina === 1}
            className={styles.button}
          >
            Anterior
          </button>

          <span>
            Página {pagina} de {totalPaginas}
          </span>

          <button
            onClick={() => setPagina(pagina + 1)}
            disabled={pagina === totalPaginas}
            className={styles.button}
          >
            Siguiente
          </button>
        </div>

        <Link to="/" className={styles.textVolver}>
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
};

export default ListaUsuarios;
