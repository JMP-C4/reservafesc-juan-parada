function TarjetaAula({ aula }) {
  return (
    <article className="tarjeta">
      <h2>Aula {aula.nombre}</h2>
      <p>
        Capacidad: {aula.capacidad} puestos · {aula.libre ? "Libre" : "Ocupada"}
      </p>
    </article>
  );
}

export default TarjetaAula;
