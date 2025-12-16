import React from "react";
import Inicio from "./sections/Inicio";
import styles from "./Dashboard.module.css";

const Dashboard: React.FC = () => {
  return (
    <div className={styles.dashboardWrapper}>
    <main className={styles.dashboard}>
      <Inicio />
    </main>
    </div>
  );
};

export default Dashboard;
