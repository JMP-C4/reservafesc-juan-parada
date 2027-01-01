// Listado de aulas (HU05) con filtro por nombre y capacidad mínima (HU06).
// Evolución de index.html (Laboratorios 3 y 4) y de react/<nombre> (Laboratorio 5):
// ahora los datos vienen de la API en lugar de datos.js.
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../servicios/api.js";
import { contarAulas, filtrarAulas } from "../utilidades/textos.js";
import TarjetaAula from "../componentes/TarjetaAula.jsx";
import Encabezado from "../componentes/Encabezado.jsx";
import Mensaje from "../componentes/Mensaje.jsx";

export default function Aulas() {
  const [aulas, setAulas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [filtros, setFiltros] = useState({ nombre: "", capacidad: "" });

  useEffect(() => {
    api("/api/aulas")
      .then(setAulas)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false));
  }, []);

  // Se calcula en cada render a partir del estado; no se guarda aparte (Lab 5, B2).
  const filtradas = filtrarAulas(aulas, filtros);
  const cambiar = (evento) => setFiltros({ ...filtros, [evento.target.name]: evento.target.value });

  return (
    <>
      <Encabezado titulo="Encuentra tu espacio" descripcion="El lugar ideal para aprender, colaborar y crear.">
        <Link className="boton" to="/reservar">+ Nueva reserva</Link>
      </Encabezado>

      <section className="destacado" aria-labelledby="titulo-destacado">
        <div className="destacado__texto">
          <p className="sobretitulo">Tu próxima idea empieza aquí</p>
          <h2 id="titulo-destacado">Espacios que se adaptan a ti</h2>
          <p>Consulta las aulas y reserva en unos pasos.</p>
        </div>
        <div className="disponibilidad">
          <div>
            <p className="sobretitulo">Aulas activas</p>
            <p className="disponibilidad__numero">{contarAulas(aulas.length)}</p>
            <p className="disponibilidad__nota">en el campus</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-aulas">
        <div className="seccion-cabecera">
          <h2 id="titulo-aulas">Aulas</h2>
          <p className="texto-suave" aria-live="polite">{contarAulas(filtradas.length)}</p>
        </div>

        <form className="filtros" role="search" aria-label="Filtrar aulas" onSubmit={(e) => e.preventDefault()}>
          <div className="filtros__campo filtros__campo--nombre">
            <label className="buscador__etiqueta" htmlFor="buscar-aula">Buscar por nombre o ubicación</label>
            <input className="buscador__campo" type="search" id="buscar-aula" name="nombre"
              placeholder="Ej.: B2, bloque C" autoComplete="off" value={filtros.nombre} onChange={cambiar} />
          </div>
          <div className="filtros__campo filtros__campo--capacidad">
            <label className="buscador__etiqueta" htmlFor="capacidad-minima">Capacidad mínima</label>
            <input className="buscador__campo" type="number" id="capacidad-minima" name="capacidad" min="1"
              inputMode="numeric" placeholder="Personas" value={filtros.capacidad} onChange={cambiar} />
          </div>
          <button className="boton-contorno filtros__borrar" type="button"
            onClick={() => setFiltros({ nombre: "", capacidad: "" })}>
            Borrar filtros
          </button>
        </form>

        <Mensaje>{error}</Mensaje>
        {cargando && <p role="status">Cargando aulas…</p>}
        {!cargando && !error && filtradas.length === 0 && (
          <p className="sin-resultados" role="status">No hay aulas que coincidan con los filtros.</p>
        )}
        <div className="tarjetas">
          {filtradas.map((aula) => <TarjetaAula key={aula.id} aula={aula} />)}
        </div>
      </section>
    </>
  );
}
