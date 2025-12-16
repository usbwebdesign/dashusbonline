import React from "react";
import ListaUsuarios from "../ListaAlumnos";

const Administracion: React.FC = () => {
  return (
    <section>


      <div style={{ marginTop: "2rem" }}>
        <ListaUsuarios />
      </div>
    </section>
  );
};

export default Administracion;
