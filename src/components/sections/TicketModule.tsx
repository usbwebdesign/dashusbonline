import { useEffect, useState, useRef, useCallback } from "react";
import { supabase } from "../../lib/supabaseClient";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Trash2,
  Plus,
  X
} from "lucide-react";
import "./TicketModule.modules.css";

type TicketMinimal = {
  id: string;
  solicitud: string;
  programa: string;
  prioridad: string;
  estado: string;
  user_email: string;
};

type TicketDB = {
  id: string;
  solicitud: string;
  programa: string;
  prioridad: string;
  estado: string;
  user_id: string;
};

export default function TicketModuleGlass() {
  const [tickets, setTickets] = useState<TicketMinimal[]>([]);
  const [pagina, setPagina] = useState(1);
  const ticketsPorPagina = 5;

  const [buscar, setBuscar] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());
  const [confirmDelete, setConfirmDelete] = useState(false);

  const [undoVisible, setUndoVisible] = useState(false);
  const [backupTickets, setBackupTickets] = useState<TicketMinimal[]>([]);
  const undoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ===========================
     NUEVO: CREAR TICKET
  =========================== */

  const [crearOpen, setCrearOpen] = useState(false);
  const [nuevoTicket, setNuevoTicket] = useState({
    solicitud: "",
    programa: "",
    prioridad: "Media",
    estado: "Abierto",
    descripcion: ""
  });

  /* ===========================
     FETCH
  =========================== */

  useEffect(() => {
    fetchTickets();
  }, []);

  useEffect(() => {
    setPagina(1);
  }, [buscar]);

  const fetchTickets = async () => {
    try {
      const { data, error } = await supabase
        .from("Tickets")
        .select("id, solicitud, programa, prioridad, estado, user_id")
        .order("created_at", { ascending: false });

      if (error || !data) return;

      const ticketsWithUser: TicketMinimal[] = await Promise.all(
        (data as TicketDB[]).map(async ticket => {
          const { data: userData } = await supabase
            .from("users")
            .select("email")
            .eq("id", ticket.user_id)
            .single();

          return {
            id: ticket.id,
            solicitud: ticket.solicitud,
            programa: ticket.programa,
            prioridad: ticket.prioridad,
            estado: ticket.estado,
            user_email: userData?.email ?? "Desconocido"
          };
        })
      );

      setTickets(ticketsWithUser);
    } catch (err) {
      console.error(err);
    }
  };

  /* ===========================
     BUSCADOR
  =========================== */

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBuscar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBuscar(value);
    setSearchOpen(value.trim() !== "");
  };

  /* ===========================
     SELECCIÓN
  =========================== */

  const toggleSeleccion = (id: string) => {
    setSeleccionados(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    setConfirmDelete(false);
  };

  /* ===========================
     BORRADO + UNDO
  =========================== */

  const ejecutarBorrado = async (ids: string[]) => {
    await supabase.from("Tickets").delete().in("id", ids);
  };

  const borrarSeleccionados = useCallback(async () => {
    if (seleccionados.size === 0) return;

    const ids = Array.from(seleccionados);

    setBackupTickets(tickets);
    setTickets(prev => prev.filter(t => !ids.includes(t.id)));
    setSeleccionados(new Set());
    setConfirmDelete(false);
    setUndoVisible(true);

    undoTimer.current = setTimeout(async () => {
      await ejecutarBorrado(ids);
      setUndoVisible(false);
    }, 5000);
  }, [seleccionados, tickets]);

  const undoDelete = () => {
    if (undoTimer.current) clearTimeout(undoTimer.current);
    setTickets(backupTickets);
    setUndoVisible(false);
  };

  /* ===========================
     NUEVO: GUARDAR TICKET
  =========================== */

  const crearTicket = async () => {
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) return;

    await supabase.from("Tickets").insert({
      ...nuevoTicket,
      user_id: user.id
    });

    setCrearOpen(false);
    setNuevoTicket({
      solicitud: "",
      programa: "",
      prioridad: "Media",
      estado: "Abierto",
      descripcion: ""
    });

    fetchTickets();
  };

  /* ===========================
     FILTRADO + PAGINACIÓN
  =========================== */

  const ticketsFiltrados = tickets.filter(t => {
    const texto = buscar.toLowerCase();
    return (
      t.solicitud.toLowerCase().includes(texto) ||
      t.programa.toLowerCase().includes(texto) ||
      t.user_email.toLowerCase().includes(texto)
    );
  });

  const indiceUltimo = pagina * ticketsPorPagina;
  const indicePrimero = indiceUltimo - ticketsPorPagina;
  const ticketsActuales = ticketsFiltrados.slice(
    indicePrimero,
    indiceUltimo
  );

  const totalPaginas = Math.ceil(
    ticketsFiltrados.length / ticketsPorPagina
  );

  /* ===========================
     RENDER
  =========================== */

  return (
    <div className="pageBg">
      <div className="topRow">
        <div className="searchWrapper" ref={searchRef}>
          {!searchOpen && (
            <Search
              className="searchIconStatic"
              size={20}
              onClick={() => setSearchOpen(true)}
            />
          )}

          <input
            type="text"
            placeholder="Buscar por solicitud, programa o usuario..."
            className={`searchInput ${searchOpen ? "open" : ""}`}
            value={buscar}
            onChange={handleBuscar}
          />
        </div>

        <div className="topActions">
          {/* NUEVO BOTÓN */}
          <button
            className="createButton"
            onClick={() => setCrearOpen(true)}
          >
            <Plus size={18} />
            Crear Incidencia
          </button>

          <button
            className={`deleteButton ${seleccionados.size ? "active" : ""}`}
            disabled={seleccionados.size === 0}
            onClick={() =>
              confirmDelete ? borrarSeleccionados() : setConfirmDelete(true)
            }
            onMouseLeave={() => setConfirmDelete(false)}
          >
            <Trash2 size={18} />
            {confirmDelete
              ? `Confirmar (${seleccionados.size})`
              : `Borrar (${seleccionados.size})`}
          </button>
        </div>
      </div>

      {/* TABLA ORIGINAL — SIN TOCAR */}
      <div className="container">
        <div className="listWrapper">
          <div className="headerRow">
            <span />
            <span>Solicitud</span>
            <span>Programa</span>
            <span>Prioridad</span>
            <span>Estado</span>
            <span>Usuario</span>
          </div>

          <ul className="list">
            {ticketsActuales.map(ticket => (
              <li
                key={ticket.id}
                className={`listItem ${
                  seleccionados.has(ticket.id) ? "selected" : ""
                }`}
              >
                <span>
                  <input
                    type="checkbox"
                    checked={seleccionados.has(ticket.id)}
                    onChange={() => toggleSeleccion(ticket.id)}
                  />
                </span>
                <span>{ticket.solicitud}</span>
                <span>{ticket.programa}</span>
                <span>{ticket.prioridad}</span>
                <span>{ticket.estado}</span>
                <span>{ticket.user_email}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="paginacion">
          <div className="buttons">
            <button
              onClick={() => setPagina(pagina - 1)}
              disabled={pagina === 1}
              className="button"
            >
              <ChevronLeft size={18} />
            </button>

            <span className="numeracion">
              {pagina} de {totalPaginas}
            </span>

            <button
              onClick={() => setPagina(pagina + 1)}
              disabled={pagina === totalPaginas}
              className="button"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {undoVisible && (
        <div className="undoToast">
          Tickets eliminados
          <button onClick={undoDelete}>Deshacer</button>
        </div>
      )}

      {/* ===========================
         MODAL CREAR TICKET MEJORADA
      =========================== */}

      {crearOpen && (
        <div className="modalOverlay">
          <div className="modalCard">
            <button
              className="closeModal"
              onClick={() => setCrearOpen(false)}
            >
              <X size={18} />
            </button>

            <h3>Crear Incidencia</h3>

            {/* SOLICITUD */}
            <input
              placeholder="Título de la incidencia"
              value={nuevoTicket.solicitud}
              onChange={e =>
                setNuevoTicket({
                  ...nuevoTicket,
                  solicitud: e.target.value
                })
              }
            />

            {/* PROGRAMA — SELECT */}
            <select
              value={nuevoTicket.programa}
              onChange={e =>
                setNuevoTicket({
                  ...nuevoTicket,
                  programa: e.target.value
                })
              }
            >
              <option value="">Selecciona un programa</option>
              <option>
                Doctorado en Comunicación Audiovisual Estratégica
              </option>
              <option>Especialidad en Logística</option>
              <option>Especialidad en Mercadotecnia Estratégica</option>
              <option>
                Especialidad en Gestión Educativa y Talento Humano
              </option>
            </select>
            
            {/* PRIORIDAD */}
            <select
              value={nuevoTicket.prioridad}
              onChange={e =>
                setNuevoTicket({
                  ...nuevoTicket,
                  prioridad: e.target.value
                })
              }
            >
              <option>Baja</option>
              <option>Media</option>
              <option>Alta</option>
            </select>

            {/* DESCRIPCIÓN */}
            <textarea
              placeholder="Descripción detallada de la incidencia"
              rows={4}
              value={(nuevoTicket as any).descripcion || ""}
              onChange={e =>
                setNuevoTicket({
                  ...nuevoTicket,
                  descripcion: e.target.value
                } as any)
              }
            />

            {/* IMAGEN */}
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: 13,
                opacity: 0.85,
                cursor: "pointer"
              }}
            >
              Evidencia (imagen)
              <input
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={e => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  console.log("Imagen seleccionada:", file);
                }}
              />
              <span
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px dashed rgba(255,255,255,0.25)",
                  textAlign: "center"
                }}
              >
                Click para seleccionar imagen
              </span>
            </label>



            <button className="submitTicket" onClick={crearTicket}>
              Crear Incidencia
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
