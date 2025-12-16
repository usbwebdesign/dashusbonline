import React from "react";
import ComparativoLogins from "./BarraPromLogins";
import styles from "./BarraPromLoginsCard.module.css";

interface BarraPromLoginsCardProps {
  title?: string;
}

const BarraPromLoginsCard: React.FC<BarraPromLoginsCardProps> = ({
  title = "Comparativo de Promedio de Logins",
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{title}</h3>
      </div>

      <div className={styles.chartContainer}>
        <ComparativoLogins />
      </div>
    </div>
  );
};

export default BarraPromLoginsCard;
