import React from "react";
import BarraPromDocentesSessions from "./BarraPromDocentesSessions";
import styles from "./BarraPromDocentesSessions.module.css";

interface CardProps {
  title?: string;
  subtitle?: string;
}

const BarraPromDocentesSessionsCard: React.FC<CardProps> = ({
  title = "Sesiones Docentes por Hora",
  // subtitle = "Distribución de actividad según conexiones registradas",
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{title}</h3>
        {/* <p>{subtitle}</p> */}
      </div>

      <div className={styles.chartContainer}>
        <BarraPromDocentesSessions />
      </div>
    </div>
  );
};

export default BarraPromDocentesSessionsCard;
