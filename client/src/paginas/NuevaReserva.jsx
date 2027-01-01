// Solicitar una reserva (HU07) con la disponibilidad de franjas (HU10).
// Evolución del formulario de los Días 4 y 5: useState, preventDefault y find, y ahora
// la reserva se guarda en el servidor, que vuelve a validar todo (RN-10).
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { api } from "../servicios/api.js";
import { hoy, sumarDias } from "../utilidades/textos.js";
import Encabezado from "../componentes/Encabezado.jsx";
import Mensaje from "../componentes/Mensaje.jsx";

const VACIO = { aula: "", fecha: "", franja: "", personas: "", motivo: "" };

export default function NuevaReserva() {
  const [parametros] = useSearchParams();
  const [aulas, setAulas] = useState([]);
  const [franjas, setFranjas] = useState([]);
  const [datos, setDatos] = useState({ ...VACIO, aula: parametros.get("aula") ?? "" });
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");
  const [enviando, setEnviando] = useState(false);
  const manana = sumarDias(hoy(), 1);

  useEffect(() => {
    api("/api/aulas").then(setAulas).catch((e) => setError(e.message));
  }, []);

  // Cada vez que cambian el aula o la fecha, se consulta qué franjas están libres.
  useEffect(() => {
    if (!datos.aula || !datos.fecha) return setFranjas([]);
    let vigente = true;
    api(`/api/aulas/${datos.aula}/disponibilidad?fecha=${datos.fecha}`)
      .then((lista) => vigente && setFranjas(lista))
      .catch(() => vigente && setFranjas([]));
    return () => { vigente = false; };
  }, [datos.aula, datos.fecha, exito]);

  const aula = aulas.find((a) => String(a.id) === datos.aula);
  const cambiar = (evento) => setDatos({ ...datos, [evento.target.name]: evento.target.value });

  // Validación en la pantalla para ayudar al usuario; el servidor repite todas (RN-10).
  function validar() {
    if (!datos.aula) return "Seleccione un aula.";
    if (!datos.fecha) return "Seleccione la fecha.";
    if (datos.fecha < manana) return "La fecha debe ser posterior a hoy.";
    if (!datos.franja) return "Seleccione una franja horaria.";
    const personas = Number(datos.personas);
    if (!Number.isInteger(personas) || personas < 1) return "El número de personas debe ser un entero mayor que 0.";
    if (aula && personas > aula.capacidad) return `Sin cupo: el aula ${aula.nombre} tiene ${aula.capacidad} puestos.`;
    if (!datos.motivo.trim()) return "Escriba el motivo de la reserva.";
    return "";
  }

  async function enviar(evento) {
    evento.preventDefault();
    setExito("");
    const problema = validar();
    if (problema) return setError(problema);
    setError("");
    setEnviando(true);
    try {
      const reserva = await api("/api/reservas", {
        metodo: "POST",
        datos: { aula_id: Number(datos.aula), fecha: datos.fecha, franja: datos.franja,
          personas: Number(datos.personas), motivo: datos.motivo.trim() },
      });
      setExito(`Reserva enviada: aula ${reserva.aula} el ${reserva.fecha}, ${reserva.franja}. Queda pendiente de aprobación.`);
      setDatos({ ...VACIO, aula: datos.aula, fecha: datos.fecha });
    } catch (e) {
      setError(e.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <Encabezado titulo="Nueva reserva" descripcion="Elige los detalles de tu reserva. Un administrador la aprobará." />

      <div className="reserva">
        <section className="panel reserva__formulario" aria-labelledby="titulo-datos">
          <div className="panel__cabecera">
            <h2 id="titulo-datos">Datos de la reserva</h2>
          </div>

          <form className="formulario" onSubmit={enviar} noValidate>
            <label className="formulario__etiqueta" htmlFor="aula">Aula</label>
            <select className="formulario__campo" id="aula" name="aula" value={datos.aula} onChange={cambiar}>
              <option value="">Selecciona un aula</option>
              {aulas.map((a) => (
                <option key={a.id} value={a.id}>{a.nombre} · {a.capacidad} puestos · {a.ubicacion}</option>
              ))}
            </select>

            <label className="formulario__etiqueta" htmlFor="fecha">Fecha</label>
            <input className="formulario__campo" type="date" id="fecha" name="fecha" min={manana}
              value={datos.fecha} onChange={cambiar} />

            <fieldset className="formulario__grupo">
              <legend className="formulario__etiqueta">Franja horaria</legend>
              {franjas.length === 0 ? (
                <p className="formulario__ayuda">Elija un aula y una fecha para ver las franjas libres.</p>
              ) : (
                <div className="franjas">
                  {franjas.map(({ franja, libre }) => (
                    <label key={franja}>
                      <input className="franja__input" type="radio" name="franja" value={franja}
                        checked={datos.franja === franja} disabled={!libre} onChange={cambiar} />
                      <span className="franja__texto">{franja.replace("-", " – ")}{libre ? "" : " · ocupada"}</span>
                    </label>
                  ))}
                </div>
              )}
            </fieldset>

            <label className="formulario__etiqueta" htmlFor="personas">Número de personas</label>
            <input className="formulario__campo" type="number" id="personas" name="personas" min="1"
              max={aula?.capacidad} inputMode="numeric" placeholder="Ej.: 10" value={datos.personas} onChange={cambiar}
              aria-describedby="ayuda-personas" />
            <p className="formulario__ayuda" id="ayuda-personas">
              {aula ? `Capacidad del aula: ${aula.capacidad} personas.` : "Elige un aula para ver su capacidad."}
            </p>

            <label className="formulario__etiqueta" htmlFor="motivo">Motivo</label>
            <textarea className="formulario__campo" id="motivo" name="motivo" rows="3" maxLength="200"
              placeholder="Ej.: Grupo de estudio de cálculo" value={datos.motivo} onChange={cambiar} />

            <Mensaje titulo="Revise la reserva">{error}</Mensaje>
            <Mensaje tipo="exito" titulo="¡Listo!">{exito}</Mensaje>
            {exito && <p><Link className="enlace-flecha" to="/mis-reservas">Ver mis reservas →</Link></p>}

            <div className="formulario__pie">
              <p className="formulario__ayuda">La reserva queda pendiente hasta que un administrador la apruebe.</p>
              <button className="boton" type="submit" disabled={enviando}>
                {enviando ? "Enviando…" : "Reservar →"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
