// Mis reservas (HU08) y cancelación (HU09, RN-06).
import { useCallback, useEffect, useState } from "react";
import { api } from "../servicios/api.js";
import { fechaLegible, hoy } from "../utilidades/textos.js";
import Encabezado from "../componentes/Encabezado.jsx";
import EstadoReserva from "../componentes/EstadoReserva.jsx";
import Mensaje from "../componentes/Mensaje.jsx";

// RN-06: se puede cancelar si está pendiente o aprobada y la fecha no ha pasado.
const sePuedeCancelar = (r) => ["pendiente", "aprobada"].includes(r.estado) && r.fecha >= hoy();

export default function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cargar = useCallback(() => {
    api("/api/reservas/mias").then(setReservas).catch((e) => setError(e.message));
  }, []);
  useEffect(cargar, [cargar]);

  async function cancelar(reserva) {
    if (!window.confirm(`¿Cancelar la reserva del aula ${reserva.aula} el ${fechaLegible(reserva.fecha)}?`)) return;
    setError("");
    try {
      await api(`/api/reservas/${reserva.id}/cancelar`, { metodo: "PATCH" });
      setAviso(`Reserva del aula ${reserva.aula} cancelada. La franja quedó libre.`);
      cargar();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <Encabezado titulo="Mis reservas" descripcion="Tus solicitudes ordenadas por fecha, con su estado." />
      <Mensaje>{error}</Mensaje>
      <Mensaje tipo="exito">{aviso}</Mensaje>
      {reservas === null && !error && <p role="status">Cargando reservas…</p>}
      {reservas?.length === 0 && <p className="sin-resultados">Todavía no tienes reservas.</p>}
      <ul className="filas">
        {reservas?.map((r) => (
          <li key={r.id} className="fila panel">
            <div className="fila__principal">
              <p className="fila__titulo">Aula {r.aula}</p>
              <p className="texto-suave">{fechaLegible(r.fecha)} · {r.franja.replace("-", " – ")} · {r.personas} personas</p>
              <p className="fila__detalle">{r.motivo}</p>
            </div>
            <div className="fila__acciones">
              <EstadoReserva estado={r.estado} />
              {sePuedeCancelar(r) && (
                <button className="boton-contorno boton--pequeno" type="button" onClick={() => cancelar(r)}>Cancelar</button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
