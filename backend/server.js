// server.js
// Servidor Express optimizado para Render + NeoLMS
// Cache en memoria, control de rate limit, rutas consolidadas y seguras

import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import Bottleneck from "bottleneck";

/* =========================
   CONFIGURACIÓN BASE
========================= */

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const NEO_API = "https://usbmexicoonline.neolms.com/api/v3";

if (!process.env.NEO_API_KEY) {
  console.error("❌ NEO_API_KEY no definido en variables de entorno");
}

/* =========================
   AXIOS + RATE LIMIT
========================= */

const limiter = new Bottleneck({
  minTime: 350,
  maxConcurrent: 1,
});

const axiosLimited = (config) =>
  limiter.schedule(() =>
    axios({
      ...config,
      headers: {
        "x-api-key": process.env.NEO_API_KEY,
        Accept: "application/json",
        ...(config.headers || {}),
      },
    })
  );

/* =========================
   CACHE SIMPLE EN MEMORIA
========================= */

const cache = new Map();
const TTL = 5 * 60 * 1000; // 5 minutos

function getCache(key) {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() - item.timestamp > TTL) {
    cache.delete(key);
    return null;
  }
  return item.data;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

/* =========================
   HELPERS
========================= */

const formatoFecha = (fecha) =>
  fecha.toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const formatoHora = (fecha) =>
  fecha.toLocaleTimeString("es-MX", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

function calcularDuracion(inicio, fin) {
  if (!fin) return "En curso";
  const duracionMin = Math.floor((fin - inicio) / 60000);
  const h = Math.floor(duracionMin / 60);
  const m = duracionMin % 60;
  let txt = "";
  if (h > 0) txt += `${h} hora${h > 1 ? "s" : ""}`;
  if (m > 0) txt += `${h > 0 ? " y " : ""}${m} minuto${m > 1 ? "s" : ""}`;
  return txt || "0 minutos";
}

async function fetchNeo(url) {
  const cacheKey = url;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const res = await axiosLimited({ method: "GET", url });
  setCache(cacheKey, res.data);
  return res.data;
}

/* =========================
   RUTAS BÁSICAS
========================= */

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.get("/api/users", async (req, res) => {
  try {
    const data = await fetchNeo(`${NEO_API}/users?$limit=100`);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/students", async (req, res) => {
  try {
    const data = await fetchNeo(
      `${NEO_API}/users?$filter={"roles":"Student"}&$limit=100`
    );
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/docentes", async (req, res) => {
  try {
    const data = await fetchNeo(
      `${NEO_API}/users?$filter={"roles":"Teacher"}&$limit=100`
    );
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/groups", async (req, res) => {
  try {
    const data = await fetchNeo(`${NEO_API}/groups`);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/active-classes", async (req, res) => {
  try {
    const data = await fetchNeo(
      `${NEO_API}/classes?$filter={"archived":false}&$limit=100`
    );
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* =========================
   SESIONES (GENÉRICO)
========================= */

async function obtenerSesionesPorRol(rol) {
  const usuarios = await fetchNeo(
    `${NEO_API}/users?$filter={"roles":"${rol}"}&$limit=100`
  );

  const resultados = [];

  for (const u of usuarios) {
    const sesiones = await fetchNeo(`${NEO_API}/users/${u.id}/sessions`);

    if (!sesiones.length) {
      resultados.push({
        id: u.id,
        nombre: `${u.first_name} ${u.last_name}`,
        inicio: null,
        fin: null,
        duracion: "Sin sesión registrada",
      });
      continue;
    }

    const ultima = sesiones[sesiones.length - 1];
    const inicio = new Date(ultima.login_at);
    const fin = ultima.logout_at ? new Date(ultima.logout_at) : null;

    resultados.push({
      id: u.id,
      nombre: `${u.first_name} ${u.last_name}`,
      inicio: `${formatoFecha(inicio)} ${formatoHora(inicio)}`,
      fin: fin ? `${formatoFecha(fin)} ${formatoHora(fin)}` : "Sesión activa",
      duracion: calcularDuracion(inicio, fin),
    });
  }

  return resultados;
}

app.get("/api/student-sessions", async (req, res) => {
  try {
    const data = await obtenerSesionesPorRol("Student");
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/teacher-sessions", async (req, res) => {
  try {
    const data = await obtenerSesionesPorRol("Teacher");
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/users/:id/sessions", async (req, res) => {
  try {
    const sesiones = await fetchNeo(
      `${NEO_API}/users/${req.params.id}/sessions`
    );

    if (!sesiones.length) {
      return res.json({ total_sesiones: 0, ultima_sesion: null });
    }

    const ultima = sesiones[sesiones.length - 1];
    const inicio = new Date(ultima.login_at);
    const fin = ultima.logout_at ? new Date(ultima.logout_at) : null;

    res.json({
      total_sesiones: sesiones.length,
      ultima_sesion: {
        inicio: `${formatoFecha(inicio)} ${formatoHora(inicio)}`,
        fin: fin ? `${formatoFecha(fin)} ${formatoHora(fin)}` : "Sesión activa",
        duracion: calcularDuracion(inicio, fin),
      },
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* =========================
   CLASES Y DESEMPEÑO
========================= */

app.get("/api/users/:id/active-classes", async (req, res) => {
  try {
    const classes = await fetchNeo(
      `${NEO_API}/users/${req.params.id}/class_students?$include=class`
    );

    const active = classes
      .filter((c) => c.class && !c.class.archived)
      .map((c) => ({ id: c.class.id, name: c.class.name }));

    res.json({ total: active.length, classes: active });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/assignment-grades/:id", async (req, res) => {
  try {
    const data = await fetchNeo(
      `${NEO_API}/users/${req.params.id}/assignment_grades`
    );

    res.json({
      total: data.length,
      completadas: data.filter((t) => !t.missing).length,
      faltantes: data.filter((t) => t.missing).length,
      detalles: data,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
  console.log(`🚀 Server listo en puerto ${PORT}`);
});