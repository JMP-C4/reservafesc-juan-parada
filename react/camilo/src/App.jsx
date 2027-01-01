import { useState } from "react";
import { aulas } from "./datos";
import TarjetaAula from "./TarjetaAula";
import FormularioReserva from "./FormularioReserva";

function App() {
  // Estado: lo que la persona escribe en el buscador.
  const [texto, setTexto] = useState("");

  // Se filtra sin distinguir mayúsculas de minúsculas.
  const filtradas = aulas.filter((aula) =>
    aula.nombre.toLowerCase().includes(texto.trim().toLowerCase()),
  );

  // B2: el contador se calcula a partir de filtradas, no es un estado aparte.
  const total = filtradas.length;
  const contador = `${total} ${total === 1 ? "aula" : "aulas"}`;

  return (
    <main>
      <header className="encabezado">
        <p className="marca">ReservaFESC</p>
        <h1>Aulas disponibles</h1>
      </header>

      <section className="busqueda">
        <label htmlFor="buscador">Buscar aula</label>
        <input
          id="buscador"
          type="search"
          placeholder="Ejemplo: b2"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <p className="contador" aria-live="polite">{contador}</p>
      </section>

      {total === 0 ? (
        <p className="vacio">No hay aulas que coincidan con «{texto}».</p>
      ) : (
        <section className="aulas" aria-label="Listado de aulas">
          {filtradas.map((aula) => (
            <TarjetaAula key={aula.nombre} aula={aula} />
          ))}
        </section>
      )}

      <FormularioReserva />
    </main>
  );
}

export default App;
