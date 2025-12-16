import React from "react";
import styles from "./SkeletonStatsCards.module.css";

const SkeletonStatsCards: React.FC = () => {
  return (
    <div className={styles.cards}>
      {[1, 2, 3].map((i) => (
        <div key={i} className={styles.card}>
          <div className={styles.skeletonLabel}></div>
          <div className={styles.skeletonValue}></div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonStatsCards;
