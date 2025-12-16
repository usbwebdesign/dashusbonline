import { ChevronLeft } from "lucide-react";
import styles from "./PerfilAlumnos.module.css";

interface ClasesActivasSubProps {
  clases: { class_id: number; class_name: string }[];
  onBack: () => void;
}

export default function ClasesActivasSub({ clases, onBack }: ClasesActivasSubProps) {
  return (
    <div className={styles.container}>
      <button className={styles.BotonVolver} onClick={onBack}>
        <ChevronLeft size={22} strokeWidth={2.5} />
      </button>

      <h1 className={styles.NombreUsuario}>Clases activas</h1>

      <ol className={styles.ListaMaterias}>
        {clases.map((c) => (
          <li key={c.class_id}>{c.class_name}</li>
        ))}
      </ol>
    </div>
  );
}
