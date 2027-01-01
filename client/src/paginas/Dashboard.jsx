// Dashboard de estadísticas (HU17, HU18, HU19) para docentes y administradores.
// Cada gráfico tiene una sola serie, por eso un solo color y sin leyenda; los valores
// se ven al pasar el cursor y en la tabla de cada gráfico.
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { api } from "../servicios/api.js";
import { fechaLegible, hoy, sumarDias } from "../utilidades/textos.js";
import Encabezado from "../componentes/Encabezado.jsx";
import Mensaje from "../componentes/Mensaje.jsx";
import useColorGrafico from "../componentes/useColorGrafico.js";

const RANGOS = [
  ["Últimos 30 días", -29, 0],
  ["Próximos 30 días", 1, 30],
  ["Últimos 15 y próximos 15", -14, 15],
];

function Recuadro({ etiqueta, valor, nota }) {
  return (
    <div className="recuadro panel">
      <p className="recuadro__etiqueta">{etiqueta}</p>
      <p className="recuadro__valor">{valor}</p>
      {nota && <p className="recuadro__nota">{nota}</p>}
    </div>
  );
}

function TablaDatos({ titulo, columnas, filas }) {
  return (
    <details className="tabla-datos">
      <summary>Ver los datos en tabla</summary>
      <table>
        <caption className="solo-lector">{titulo}</caption>
        <thead><tr>{columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{filas.map((fila) => <tr key={fila[0]}>{fila.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
      </table>
    </details>
  );
}

// Tooltip con los colores de texto del tema (el texto nunca usa el color de la serie).
function Globo({ active, payload, label, formato }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="globo">
      <p className="globo__titulo">{label}</p>
      <p>{formato(payload[0].payload)}</p>
    </div>
  );
}

export default function Dashboard() {
  const color = useColorGrafico();
  const [rango, setRango] = useState({ desde: sumarDias(hoy(), -14), hasta: sumarDias(hoy(), 15) });
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!rango.desde || !rango.hasta) return;
    let vigente = true;
    setError("");
    api(`/api/estadisticas?desde=${rango.desde}&hasta=${rango.hasta}`)
      .then((d) => vigente && setDatos(d))
      .catch((e) => vigente && setError(e.message));
    return () => { vigente = false; };
  }, [rango]);

  const ejes = { stroke: color.rejilla, tick: { fill: color.texto, fontSize: 12 }, tickLine: false };
  const porDia = datos?.porDia.map((d) => ({ ...d, etiqueta: fechaLegible(d.fecha).replace(/\s\d{4}$/, "") })) ?? [];
  const totalDia = porDia.reduce((t, d) => t + d.cantidad, 0);
  const masOcupada = datos?.ocupacion.reduce((a, b) => (b.porcentaje > a.porcentaje ? b : a), datos.ocupacion[0]);

  return (
    <>
      <Encabezado titulo="Estadísticas" descripcion="Uso de las aulas en el rango de fechas elegido." />

      {/* Filtros en una sola fila, arriba de todos los gráficos */}
      <form className="filtros filtros--rango" aria-label="Rango de fechas" onSubmit={(e) => e.preventDefault()}>
        <div className="filtros__campo">
          <label className="buscador__etiqueta" htmlFor="desde">Desde</label>
          <input className="buscador__campo" type="date" id="desde" value={rango.desde} max={rango.hasta}
            onChange={(e) => setRango({ ...rango, desde: e.target.value })} />
        </div>
        <div className="filtros__campo">
          <label className="buscador__etiqueta" htmlFor="hasta">Hasta</label>
          <input className="buscador__campo" type="date" id="hasta" value={rango.hasta} min={rango.desde}
            onChange={(e) => setRango({ ...rango, hasta: e.target.value })} />
        </div>
        <div className="filtros__atajos" role="group" aria-label="Rangos rápidos">
          {RANGOS.map(([texto, a, b]) => (
            <button key={texto} type="button" className="boton-contorno boton--pequeno"
              onClick={() => setRango({ desde: sumarDias(hoy(), a), hasta: sumarDias(hoy(), b) })}>
              {texto}
            </button>
          ))}
        </div>
      </form>

      <Mensaje>{error}</Mensaje>
      {!datos && !error && <p role="status">Cargando estadísticas…</p>}

      {datos && (
        <>
          <div className="recuadros">
            <Recuadro etiqueta="Tasa de aprobación" valor={`${datos.tasaAprobacion.porcentaje} %`}
              nota={`${datos.tasaAprobacion.aprobadas} aprobadas de ${datos.tasaAprobacion.decididas} decididas`} />
            <Recuadro etiqueta="Reservas en el rango" valor={totalDia} nota="sin contar las canceladas" />
            <Recuadro etiqueta="Aula más ocupada" valor={masOcupada ? masOcupada.nombre : "—"}
              nota={masOcupada ? `${masOcupada.porcentaje} % de sus franjas` : ""} />
          </div>

          <section className="panel grafico" aria-labelledby="titulo-ocupacion">
            <h2 id="titulo-ocupacion">Ocupación por aula</h2>
            <p className="texto-suave">
              Franjas aprobadas sobre las {datos.franjasPosibles} posibles ({datos.dias} días × 7 franjas).
            </p>
            <div className="grafico__lienzo" style={{ height: 48 * datos.ocupacion.length + 40 }}>
              <ResponsiveContainer>
                <BarChart data={datos.ocupacion} layout="vertical" margin={{ left: 8, right: 24 }} barCategoryGap={6}>
                  <CartesianGrid horizontal={false} stroke={color.rejilla} />
                  <XAxis type="number" unit=" %" domain={[0, (max) => Math.max(10, Math.ceil(max / 10) * 10)]} tickCount={6} {...ejes} />
                  <YAxis type="category" dataKey="nombre" width={56} {...ejes} axisLine={false} />
                  <Tooltip cursor={{ fill: color.rejilla, opacity: 0.4 }}
                    content={<Globo formato={(a) => `${a.porcentaje} % · ${a.reservadas} franjas aprobadas${a.activa ? "" : " · desactivada"}`} />} />
                  <Bar isAnimationActive={false} dataKey="porcentaje" fill={color.marca} radius={[0, 4, 4, 0]} maxBarSize={28}
                    stroke={color.superficie} strokeWidth={2} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <TablaDatos titulo="Ocupación por aula" columnas={["Aula", "Franjas aprobadas", "Ocupación"]}
              filas={datos.ocupacion.map((a) => [a.nombre, a.reservadas, `${a.porcentaje} %`])} />
          </section>

          <section className="panel grafico" aria-labelledby="titulo-dia">
            <h2 id="titulo-dia">Reservas por día</h2>
            <p className="texto-suave">Solicitudes para cada día del rango, sin contar las canceladas.</p>
            <div className="grafico__lienzo" style={{ height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={porDia} margin={{ left: -16, right: 8 }} barCategoryGap={2}>
                  <CartesianGrid vertical={false} stroke={color.rejilla} />
                  <XAxis dataKey="etiqueta" {...ejes} interval="preserveStartEnd" minTickGap={24} />
                  <YAxis allowDecimals={false} {...ejes} axisLine={false} />
                  <Tooltip cursor={{ fill: color.rejilla, opacity: 0.4 }}
                    content={<Globo formato={(d) => `${d.cantidad} ${d.cantidad === 1 ? "reserva" : "reservas"}`} />} />
                  <Bar isAnimationActive={false} dataKey="cantidad" fill={color.marca} radius={[4, 4, 0, 0]} maxBarSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <TablaDatos titulo="Reservas por día" columnas={["Fecha", "Reservas"]}
              filas={datos.porDia.map((d) => [d.fecha, d.cantidad])} />
          </section>
        </>
      )}
    </>
  );
}
