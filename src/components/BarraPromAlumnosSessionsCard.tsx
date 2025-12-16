import React from "react";
import BarraPromAlumnosSessions from "./BarraPromAlumnosSessions";
import styles from "./BarraPromAlumnosSessions.module.css";

interface CardProps {
  title?: string;
  subtitle?: string;
}

const BarraPromAlumnosSessionsCard: React.FC<CardProps> = ({
  title = "Sesiones de Alumnos por Hora",
  // subtitle = "Actividad de conexión distribuida por franjas horarias",
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{title}</h3>
        {/* <p>{subtitle}</p> */}
      </div>

      <div className={styles.chartContainer}>
        <BarraPromAlumnosSessions />
      </div>
    </div>
  );
};

export default BarraPromAlumnosSessionsCard;
