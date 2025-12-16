// SesionesSub.tsx
import { ChevronLeft } from "lucide-react";
import styles from "./PerfilAlumnos.module.css";

interface SesionesSubProps {
  sesiones: { fecha: string; hora: string }[];
  onBack: () => void;
}

export default function SesionesSub({ sesiones, onBack }: SesionesSubProps) {
  return (
    <div className={styles.container}>
      <button className={styles.BotonVolver} onClick={onBack}>
        <ChevronLeft size={22} strokeWidth={2.5} />
      </button>

      <h1 className={styles.NombreUsuario}>Inicios de sesión</h1>

      <ol className={styles.ListaMaterias}>
        {sesiones.map((s, i) => (
          <li key={i}>
            {s.fecha} - {s.hora}
          </li>
        ))}
      </ol>
    </div>
  );
}
