// Tema claro u oscuro (Laboratorio 3). Solo cambia data-tema en <html>;
// los colores salen de las variables de base.css. Se recuerda en localStorage.
import { useEffect, useState } from "react";

export default function SelectorTema() {
  const [tema, setTema] = useState(() => localStorage.getItem("tema") ?? "claro");

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("tema", tema);
  }, [tema]);

  return (
    <div className="tema" role="group" aria-label="Tema de color">
      {[["claro", "☀ Claro"], ["oscuro", "☾ Oscuro"]].map(([valor, texto]) => (
        <button key={valor} className="tema__opcion" type="button" aria-pressed={tema === valor}
          onClick={() => setTema(valor)}>
          {texto}
        </button>
      ))}
    </div>
  );
}
