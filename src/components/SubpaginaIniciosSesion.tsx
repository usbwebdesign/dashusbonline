// SubpaginaIniciosSesion.tsx
import { ChevronLeft } from "lucide-react";
import styles from "./SubpaginaIniciosSesion.module.css";

interface Props {
  onClose: () => void;
  sesiones: Array<{
    session_id: number;
    login_date: string;
    device: string;
    ip: string;
  }>;
}

export default function SubpaginaIniciosSesion({ onClose, sesiones }: Props) {
  return (
    <div className={styles.SubPagina}>
      <button className={styles.BotonVolver} onClick={onClose}>
        <ChevronLeft size={24} strokeWidth={2.5} />
      </button>

      <h2 className={styles.Titulo}>Historial de inicios de sesión</h2>

      <div className={styles.Lista}>
        {sesiones.map((s) => (
          <div key={s.session_id} className={styles.Item}>
            <p className={styles.Fecha}>{s.login_date}</p>
            <p className={styles.Detalles}>
              {s.device} – {s.ip}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
