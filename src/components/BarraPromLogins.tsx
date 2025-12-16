import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface HoraData {
  hora: number;
  alumnos: number;
  docentes: number;
}

const data: HoraData[] = [
  { hora: 0, alumnos: 1, docentes: 0 },
  { hora: 1, alumnos: 0, docentes: 0 },
  { hora: 2, alumnos: 0, docentes: 0 },
  { hora: 3, alumnos: 0, docentes: 0 },
  { hora: 4, alumnos: 0, docentes: 0 },
  { hora: 5, alumnos: 2, docentes: 1 },
  { hora: 6, alumnos: 5, docentes: 2 },
  { hora: 7, alumnos: 12, docentes: 4 },
  { hora: 8, alumnos: 30, docentes: 10 },
  { hora: 9, alumnos: 45, docentes: 18 },
  { hora: 10, alumnos: 50, docentes: 22 },
  { hora: 11, alumnos: 48, docentes: 20 },
  { hora: 12, alumnos: 35, docentes: 15 },
  { hora: 13, alumnos: 40, docentes: 17 },
  { hora: 14, alumnos: 42, docentes: 19 },
  { hora: 15, alumnos: 38, docentes: 16 },
  { hora: 16, alumnos: 30, docentes: 14 },
  { hora: 17, alumnos: 25, docentes: 12 },
  { hora: 18, alumnos: 20, docentes: 10 },
  { hora: 19, alumnos: 15, docentes: 8 },
  { hora: 20, alumnos: 10, docentes: 6 },
  { hora: 21, alumnos: 6, docentes: 4 },
  { hora: 22, alumnos: 3, docentes: 2 },
  { hora: 23, alumnos: 1, docentes: 1 },
];

const ComparativoLogins = () => {
  return (
    <div style={{ width: "100%", maxWidth: "1000px", margin: "0 auto" }}>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />

          <XAxis
            dataKey="hora"
            tickFormatter={(h) => `${h}:00`}
            tick={{ fill: "#ffffff", fontSize: 12 }}
            label={{
              value: "Hora",
              position: "insideBottom",
              offset: -10,
              fill: "#ffffff",
            }}
          />

          <YAxis tick={{ fill: "#ffffff", fontSize: 12 }} />

          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(30, 41, 59, 0.95)",
              borderRadius: "8px",
              border: "1px solid #475569",
              color: "#ffffff",
            }}
          />

          <Legend
            verticalAlign="top"
            align="center"
            wrapperStyle={{
              paddingBottom: 20,
              color: "#ffffff",
              fontSize: 14,
            }}
          />

          <Line
            type="monotone"
            dataKey="alumnos"
            stroke="rgba(96,165,250,1)"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Alumnos"
          />

          <Line
            type="monotone"
            dataKey="docentes"
            stroke="rgba(52,211,153,1)"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Docentes"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparativoLogins;
