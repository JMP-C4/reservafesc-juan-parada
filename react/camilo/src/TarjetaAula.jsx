// Recibe un aula por props y solo se encarga de mostrarla.
function TarjetaAula({ aula }) {
  return (
    <article className="tarjeta">
      <h3>Aula {aula.nombre}</h3>
      <p>Capacidad: {aula.capacidad} puestos</p>
      <p>{aula.libre ? "Libre" : "Ocupada"}</p>
    </article>
  );
}

export default TarjetaAula;
