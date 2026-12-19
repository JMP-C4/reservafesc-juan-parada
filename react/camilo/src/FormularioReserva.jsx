import { useState } from "react";
import { aulas } from "./datos";

// Tarea A: formulario de reserva controlado con useState.
function FormularioReserva() {
  const [nombreAula, setNombreAula] = useState("");
  const [personas, setPersonas] = useState("");
  const [mensaje, setMensaje] = useState("");

  function enviar(evento) {
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();

    // Validación de campos vacíos.
    if (nombreAula === "" || personas.trim() === "") {
      setMensaje("Complete el aula y el número de personas.");
      return;
    }

    const cantidad = Number(personas);
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      setMensaje("El número de personas debe ser un entero mayor que 0.");
      return;
    }

    const aula = aulas.find((a) => a.nombre === nombreAula);

    if (!aula.libre) {
      setMensaje(`El aula ${aula.nombre} está ocupada.`);
    } else if (cantidad > aula.capacidad) {
      setMensaje(`Sin cupo: el aula ${aula.nombre} tiene ${aula.capacidad} puestos.`);
    } else {
      setMensaje(`Reserva enviada: aula ${aula.nombre} para ${cantidad} personas.`);
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>Reservar un aula</h2>

      <label htmlFor="aula">Aula</label>
      <select
        id="aula"
        value={nombreAula}
        onChange={(evento) => setNombreAula(evento.target.value)}
      >
        <option value="">Seleccione un aula</option>
        {aulas.map((aula) => (
          <option key={aula.nombre} value={aula.nombre}>
            {aula.nombre} · {aula.capacidad} puestos
          </option>
        ))}
      </select>

      <label htmlFor="personas">Número de personas</label>
      <input
        id="personas"
        type="number"
        min="1"
        value={personas}
        onChange={(evento) => setPersonas(evento.target.value)}
      />

      <button type="submit">Reservar</button>

      <p className="mensaje" role="status">{mensaje}</p>
    </form>
  );
}

export default FormularioReserva;
