import React from "react";
import styles from "./Configuracion.module.css";

const Configuracion: React.FC = () => {
  return (
    <div className={styles.configWrapper}>
      {/* Contenido principal */}
      <div className={styles.layoutWrapper}>
        
        {/* Avatar SIN BLOQUE DE FONDO */}
        <div className={styles.avatarColumn}>
          <div className={styles.avatarWrapper}>
            <img
              src="/user-avatar.jpg"
              alt="Avatar"
              className={styles.avatar}
            />

            <label htmlFor="fileInput" className={styles.avatarEditBtn}>
              ✎
            </label>

            <input
              id="fileInput"
              type="file"
              accept="image/*"
              className={styles.fileInput}
            />
          </div>
        </div>

        {/* Panel: Datos estáticos */}
        <div className={styles.dataColumn}>
          <div className={styles.panelCard}>
            <div className={styles.staticRow}>
              <span className={styles.staticLabel}>Nombre completo</span>
              <span className={styles.staticValue}>Usuario Invitado</span>
            </div>

            <div className={styles.staticRow}>
              <span className={styles.staticLabel}>Correo electrónico</span>
              <span className={styles.staticValue}>usuario@example.com</span>
            </div>
          </div>
        </div>

        <div className={styles.dataColumn}>
          <div className={styles.panelCard}>
            <div className={styles.staticRow}>
              <span className={styles.staticLabel}>Contraseña</span>
              <span className={styles.staticValue}>xxxxxxxxxxxxxxx</span>
            </div>

            <div className={styles.staticRow}>
              <span className={styles.staticLabel}>Notificaciones</span>
              <span className={styles.staticValue}>Activas</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Configuracion;
