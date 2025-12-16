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
import styles from "./BarraPromDocentesSessions.module.css";

interface HoraData {
  hora: number;
  total: number;
}

const data: HoraData[] = [
  { hora: 0, total: 0 },
  { hora: 1, total: 0 },
  { hora: 2, total: 0 },
  { hora: 3, total: 0 },
  { hora: 4, total: 0 },
  { hora: 5, total: 1 },
  { hora: 6, total: 2 },
  { hora: 7, total: 3 },
  { hora: 8, total: 5 },
  { hora: 9, total: 8 },
  { hora: 10, total: 10 },
  { hora: 11, total: 9 },
  { hora: 12, total: 7 },
  { hora: 13, total: 8 },
  { hora: 14, total: 9 },
  { hora: 15, total: 7 },
  { hora: 16, total: 6 },
  { hora: 17, total: 5 },
  { hora: 18, total: 4 },
  { hora: 19, total: 3 },
  { hora: 20, total: 2 },
  { hora: 21, total: 1 },
  { hora: 22, total: 1 },
  { hora: 23, total: 0 },
];

const BarraPromDocentesSessions = () => {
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
              value: "Docentes",
              angle: -90,
              position: "insideLeft",
              fill: "#cbd5e1",
              fontSize: 12,
            }}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(247, 243, 242, 0.9)",
              borderRadius: "8px",
              border: "1px solid #475569",
            }}
            labelStyle={{ color: "#000" }}
            itemStyle={{ color: "#000" }}
            labelFormatter={(h) => `Hora ${h}:00 Hrs`}
            formatter={(v) => [`${v} Docentes`, "Cantidad de Conexiones"]}
          />

          <Bar dataKey="total" radius={[6, 6, 0, 0]} barSize={80}>
            {data.map((entry, index) => {
              let color = "";

              if (entry.total >= 3) color = "#22c55e"; // verde
              else if (entry.total >= 2) color = "#eab308"; // amarillo
              else color = "#ef4444"; // rojo

              return <Cell key={`cell-${index}`} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarraPromDocentesSessions;
