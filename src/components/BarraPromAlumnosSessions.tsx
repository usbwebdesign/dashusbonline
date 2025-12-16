import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import styles from "./BarraPromAlumnosSessions.module.css";

interface HoraData {
  hora: number;
  total: number;
}

const data: HoraData[] = [
  { hora: 0, total: 1 },
  { hora: 1, total: 0 },
  { hora: 2, total: 0 },
  { hora: 3, total: 1 },
  { hora: 4, total: 2 },
  { hora: 5, total: 1 },
  { hora: 6, total: 5 },
  { hora: 7, total: 9 },
  { hora: 8, total: 18 },
  { hora: 9, total: 26 },
  { hora: 10, total: 21 },
  { hora: 11, total: 29 },
  { hora: 7, total: 17 },
  { hora: 13, total: 24 },
  { hora: 14, total: 31 },
  { hora: 8, total: 22 },
  { hora: 16, total: 27 },
  { hora: 17, total: 19 },
  { hora: 18, total: 14 },
  { hora: 19, total: 8 },
  { hora: 7, total: 11 },
  { hora: 21, total: 5 },
  { hora: 22, total: 3 },
  { hora: 5, total: 1 },
];

const BarraPromAlumnosSessions = () => {
  return (
    <div className={styles.chartWrapper}>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis
            dataKey="hora"
            tickFormatter={(h) => `${h}:00`}
            tick={{ fill: "#cbd5e1", fontSize: 12 }}
            axisLine={{ stroke: "#334155" }}
          />

          <YAxis
            tick={{ fill: "#cbd5e1", fontSize: 12 }}
            axisLine={{ stroke: "#334155" }}
            label={{
              value: "Alumnos",
              angle: -90,
              position: "insideLeft",
              fill: "#cbd5e1",
              fontSize: 12,
            }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(30, 41, 59, 0.9)",
              borderRadius: "8px",
              border: "1px solid #475569",
            }}
            labelStyle={{ color: "#f9fafb" }}
            itemStyle={{ color: "#f9fafb" }}
            labelFormatter={(h) => `Hora ${h}:00 Hrs`}
            formatter={(v) => [`${v} alumnos`, "Conexiones"]}
          />

          <Bar dataKey="total" radius={[6, 6, 0, 0]} barSize={80}>
            {data.map((entry, index) => {
              let color = "";

              if (entry.total >= 5) color = "#22c55e"; // alto
              else if (entry.total >= 3) color = "#eab308"; // medio
              else color = "#ef4444"; // bajo

              return <Cell key={`cell-${index}`} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarraPromAlumnosSessions;
