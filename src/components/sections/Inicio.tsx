import React, { useEffect, useState } from "react";
import StatsCards from "../StatsCards";
import SkeletonStatsCards from "../SkeletonStatsCards";
import styles from "./Inicio.module.css";
import BarraPromLoginsCard from "../BarraPromLoginsCard";
import BarraPromDocentesSessionsCard from "../BarraPromDocentesSessionsCard";
import BarraPromAlumnosSessionsCard from "../BarraPromAlumnosSessionsCard";

interface Teacher {
  roles: string[];
  archived: boolean;
}

interface Student {
  archived: boolean;
}

interface ActiveClass {
  archived: boolean;
}

const Inicio: React.FC = () => {
  const [teachersCount, setTeachersCount] = useState<number | null>(null);
  const [studentsCount, setStudentsCount] = useState<number | null>(null);
  const [classesCount, setClassesCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teachersRes, studentsRes, classesRes] = await Promise.all([
          fetch("https://usbonlinegest.onrender.com/api/docentes"),
          fetch("https://usbonlinegest.onrender.com/api/students"),
          fetch("https://usbonlinegest.onrender.com/api/active-classes"),
        ]);

        const teachersData = (await teachersRes.json()) as Teacher[];
        const studentsData = (await studentsRes.json()) as Student[];
        const classesData = (await classesRes.json()) as ActiveClass[];

        setTeachersCount(
          teachersData.filter(
            (u) => u.roles.includes("Teacher") && !u.archived
          ).length
        );

        setStudentsCount(studentsData.filter((s) => !s.archived).length);

        setClassesCount(classesData.filter((c) => !c.archived).length);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { label: "Docentes Activos", value: teachersCount ?? 0 },
    { label: "Estudiantes Activos", value: studentsCount ?? 0 },
    { label: "Clases Activas", value: classesCount ?? 0 },
  ];

  return (
    <section>
      {loading ? <SkeletonStatsCards /> : <StatsCards stats={stats} />}

      <div style={{ marginTop: "2rem" }}>
        <BarraPromLoginsCard />
      </div>

<section className={styles.rowSection}>
  <BarraPromDocentesSessionsCard />
  <BarraPromAlumnosSessionsCard />
</section>



    </section>
  );
};

export default Inicio;
