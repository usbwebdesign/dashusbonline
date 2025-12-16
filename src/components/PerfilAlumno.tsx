import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronLeft, MoveRight } from "lucide-react";
import styles from "./PerfilAlumnos.module.css";

import ClasesActivasSub from "./ClasesActivasSub";

interface Usuario {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  organization_name: string;
}

interface ClaseItem {
  class_id: number;
  class_name: string;
}

interface ClasesActivas {
  student_id: number;
  student_name: string;
  active_classes_count: number;
  active_classes: ClaseItem[];
}

interface SesionesResponse {
  total_sesiones: number;
}

function ActivityBars({ percentage = 70, bars = 30 }) {
  const filledBars = Math.round((percentage / 100) * bars);

  return (
    <div className={styles.BarrasActividadCont}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className={
            i < filledBars
              ? styles.BarraActividadFilled
              : styles.BarraActividad
          }
        ></div>
      ))}
    </div>
  );
}

interface SesionesSubProps {
  totalSesiones: number;
  onBack: () => void;
}

function SesionesSub({ totalSesiones, onBack }: SesionesSubProps) {
  // Calculamos porcentaje basado en 10 logins como máximo
  const percentage = Math.min((totalSesiones / 10) * 100, 100);

  return (
    <div className={styles.container}>
      <button className={styles.BotonVolver} onClick={onBack}>
        <ChevronLeft size={22} strokeWidth={2.5} />
      </button>

      <h1 className={styles.NombreUsuario}>Inicios de sesión</h1>

      <p style={{ fontSize: "18px", marginTop: "20px" }}>
        Total inicios de sesión: {totalSesiones}
      </p>

      <div style={{ width: "100%", marginTop: "20px" }}>
        <ActivityBars percentage={percentage} bars={30} />
        <p style={{ marginTop: "10px", fontSize: "16px", opacity: 0.8 }}>
          Actividad aproximada: {Math.round(percentage)}%
        </p>
      </div>
    </div>
  );
}

export default function PerfilUsuario() {
  const { id } = useParams();

  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [clases, setClases] = useState<ClasesActivas | null>(null);
  const [sesiones, setSesiones] = useState<SesionesResponse | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [verMasClases, setVerMasClases] = useState(false);
  const [verMasSesiones, setVerMasSesiones] = useState(false);

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const res1 = await fetch(`http://localhost:5000/api/students/${id}`);
        if (!res1.ok) throw new Error("No se pudo obtener el usuario");
        setUsuario(await res1.json());

        const res2 = await fetch(
          `http://localhost:5000/api/users/${id}/active-classes`
        );
        if (!res2.ok) throw new Error("No se pudieron obtener las clases activas");
        setClases(await res2.json());

        const res3 = await fetch(
          `http://localhost:5000/api/users/${id}/sessions`
        );
        if (!res3.ok) throw new Error("No se pudieron obtener las sesiones");
        setSesiones(await res3.json());
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError("Error desconocido");
      } finally {
        setCargando(false);
      }
    };

    obtenerDatos();
  }, [id]);

  if (cargando) return <h2 style={{ padding: 20 }}>Cargando...</h2>;
  if (error) return <h2 style={{ padding: 20 }}>Error: {error}</h2>;
  if (!usuario || !clases || !sesiones) return <h2>No se encontró el usuario</h2>;

  // Calculamos porcentaje de actividad general basado en inicios de sesión
  const actividadPorcentaje = Math.min((sesiones.total_sesiones / 10) * 100, 100);

  return (
    <div className={styles.PagPerfilFondo}>
      {verMasClases && (
        <ClasesActivasSub
          clases={clases.active_classes}
          onBack={() => setVerMasClases(false)}
        />
      )}

      {verMasSesiones && (
        <SesionesSub
          totalSesiones={sesiones.total_sesiones}
          onBack={() => setVerMasSesiones(false)}
        />
      )}

      {!verMasClases && !verMasSesiones && (
        <div className={styles.container}>
          <Link to="/lista-alumnos" className={styles.BotonVolver}>
            <ChevronLeft size={22} strokeWidth={2.5} />
          </Link>

          <div className={styles.FotoPerfil}>
            {usuario.first_name.charAt(0)}
            {usuario.last_name.charAt(0)}
          </div>

          <h1 className={styles.NombreUsuario}>
            {usuario.first_name} {usuario.last_name}
          </h1>

          <h2 className={styles.TitProgramaAcad}>Programa académico:</h2>
          <p className={styles.TitNomProgramaAcad}>
            {usuario.organization_name}
          </p>

          <div className={styles.Separador} />

          <div className={styles.EstadisticaTitulo}>
            <h2>Estadística de estudiante</h2>
          </div>

          <div className={styles.ContGenSesionesClases}>
            <div className={styles.ClasesActivas}>
              <div className={styles.FilaSuperior}>
                <p>{clases.active_classes_count}</p>
                <h2>Clases activas</h2>
              </div>

              <div className={styles.FilaInferior}>
                <p>Último mes</p>
                <button
                  onClick={() => setVerMasClases(true)}
                  className={styles.IconoFlecha}
                >
                  <MoveRight size={30} />
                </button>
              </div>
            </div>

            <div className={styles.IniciosSesion}>
              <div className={styles.FilaSuperior}>
                <p>{sesiones.total_sesiones}</p>
                <h2>Inicios de sesión</h2>
              </div>

              <div className={styles.FilaInferior}>
                <p>Último mes</p>
                <button
                  onClick={() => setVerMasSesiones(true)}
                  className={styles.IconoFlecha}
                >
                  <MoveRight size={30} />
                </button>
              </div>
            </div>
          </div>

          <div className={styles.EstadisticaTitulo}>
            <h2>Actividad</h2>
          </div>
          <div style={{ width: "100%", margin: "0 auto 2rem auto" }}>
            <ActivityBars percentage={actividadPorcentaje} bars={30} />
            <p style={{ marginTop: "10px", fontSize: "16px", opacity: 0.8 }}>
              Último mes {Math.round(actividadPorcentaje)}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
