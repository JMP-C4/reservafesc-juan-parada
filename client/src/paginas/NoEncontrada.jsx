import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <section className="panel aviso-pagina">
      <h1>Esta página no existe</h1>
      <Link className="boton" to="/">Volver a las aulas</Link>
    </section>
  );
}
