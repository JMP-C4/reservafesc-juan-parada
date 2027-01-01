import { useState } from "react";
import { aulas } from "./datos";
import TarjetaAula from "./TarjetaAula";

function App() {
  const [texto, setTexto] = useState("");
  const filtradas = aulas.filter((aula) =>
    aula.nombre.toLowerCase().includes(texto.toLowerCase()),
  );

  return (
    <main>
      <header className="encabezado">
        <p className="marca">ReservaFESC</p>
        <h1>ReservaFESC en React</h1>
        <p className="introduccion">Consulte las aulas disponibles y filtre por su nombre.</p>
      </header>

      <div className="busqueda">
        <label htmlFor="buscador">Buscar aula</label>
        <input
          id="buscador"
          type="search"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder="Ejemplo: B2"
        />
      </div>

      <p className="estado" role="status">
        {filtradas.length === 0
          ? "No hay aulas que coincidan."
          : `${filtradas.length} ${filtradas.length === 1 ? "aula" : "aulas"}`}
      </p>

      <section className="aulas" aria-label="Listado de aulas">
        {filtradas.map((aula) => (
          <TarjetaAula key={aula.nombre} aula={aula} />
        ))}
      </section>
    </main>
  );
}

export default App;
