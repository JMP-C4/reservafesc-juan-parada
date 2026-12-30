// Bandeja de reservas pendientes (HU12): aprobar o rechazar (HU13, RN-05).
import { useCallback, useEffect, useState } from "react";
import { api } from "../../servicios/api.js";
import { fechaLegible } from "../../utilidades/textos.js";
import Encabezado from "../../componentes/Encabezado.jsx";
import Mensaje from "../../componentes/Mensaje.jsx";

export default function Pendientes() {
  const [pendientes, setPendientes] = useState(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cargar = useCallback(() => {
    api("/api/reservas/pendientes").then(setPendientes).catch((e) => setError(e.message));
  }, []);
  useEffect(cargar, [cargar]);

  async function decidir(reserva, estado) {
    setError("");
    try {
      await api(`/api/reservas/${reserva.id}/decision`, { metodo: "PATCH", datos: { estado } });
      setAviso(`Reserva de ${reserva.solicitante} (aula ${reserva.aula}) ${estado}.`);
      cargar();
    } catch (e) {
      setError(e.message);
      cargar();
    }
  }

  return (
    <>
      <Encabezado titulo="Reservas pendientes" descripcion="Ordenadas por fecha. Al decidir queda registrado quién y cuándo." />
      <Mensaje>{error}</Mensaje>
      <Mensaje tipo="exito">{aviso}</Mensaje>
      {pendientes === null && !error && <p role="status">Cargando…</p>}
      {pendientes?.length === 0 && <p className="sin-resultados">No hay reservas pendientes.</p>}
      <ul className="filas">
        {pendientes?.map((r) => (
          <li key={r.id} className="fila panel">
            <div className="fila__principal">
              <p className="fila__titulo">Aula {r.aula} · {fechaLegible(r.fecha)} · {r.franja.replace("-", " – ")}</p>
              <p className="texto-suave">{r.solicitante} ({r.correo_solicitante}) · {r.personas} personas</p>
              <p className="fila__detalle">{r.motivo}</p>
            </div>
            <div className="fila__acciones">
              <button className="boton boton--pequeno" type="button" onClick={() => decidir(r, "aprobada")}>Aprobar</button>
              <button className="boton-contorno boton--pequeno" type="button" onClick={() => decidir(r, "rechazada")}>Rechazar</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
