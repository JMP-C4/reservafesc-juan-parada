import { Link } from "react-router";

export default function SinPermiso() {
  return (
    <section className="panel aviso-pagina">
      <h1>No tienes permiso para ver esta página</h1>
      <p className="texto-suave">Esta sección es para otro rol. Si crees que es un error, habla con un administrador.</p>
      <Link className="boton" to="/">Volver a las aulas</Link>
    </section>
  );
}
