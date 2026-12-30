// Del Laboratorio 5: recibe el aula por props y solo se encarga de mostrarla.
// La ilustración y las clases son las de las tarjetas del Laboratorio 3.
import { Link } from "react-router";

const ESTILOS = ["nube", "olivo", "horizonte"];

export default function TarjetaAula({ aula }) {
  const estilo = ESTILOS[aula.id % ESTILOS.length];
  return (
    <article className="tarjeta">
      <div className={`tarjeta__imagen tarjeta__imagen--${estilo}`} aria-hidden="true">
        <span className="tarjeta__numero">{String(aula.id).padStart(2, "0")}</span>
      </div>
      <div className="tarjeta__cuerpo">
        <span className="etiqueta">{aula.ubicacion || "Sin ubicación"}</span>
        <h3 className="tarjeta__titulo">Aula {aula.nombre}</h3>
        <p className="tarjeta__dato">Hasta {aula.capacidad} personas</p>
        <p className={`tarjeta__estado${aula.activa ? "" : " tarjeta__estado--ocupada"}`}>
          {aula.activa ? "Activa" : "Desactivada"}
        </p>
        {aula.activa && (
          <div className="tarjeta__acciones">
            <Link className="boton boton--pequeno" to={`/reservar?aula=${aula.id}`}>Reservar →</Link>
          </div>
        )}
      </div>
    </article>
  );
}
