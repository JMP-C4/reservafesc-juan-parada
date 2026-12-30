// Estructura de todas las pantallas con sesión: barra lateral con el menú según el rol
// (HU04), barra superior con el tema y el botón de salir, y la página en el centro.
// Es el mismo diseño de index.html y reserva.html del Laboratorio 3.
import { NavLink, Outlet, useNavigate } from "react-router";
import { useSesion } from "../servicios/sesion.jsx";
import { iniciales, ROLES } from "../utilidades/textos.js";
import SelectorTema from "./SelectorTema.jsx";

// Cada opción del menú dice qué roles la ven.
export const MENU = [
  { ruta: "/", texto: "Explorar aulas", icono: "▦", roles: ["estudiante", "docente", "administrador"] },
  { ruta: "/reservar", texto: "Nueva reserva", icono: "+", roles: ["estudiante", "docente", "administrador"] },
  { ruta: "/mis-reservas", texto: "Mis reservas", icono: "▣", roles: ["estudiante", "docente", "administrador"] },
  { ruta: "/estadisticas", texto: "Estadísticas", icono: "▥", roles: ["docente", "administrador"] },
  { ruta: "/admin/pendientes", texto: "Reservas pendientes", icono: "◷", roles: ["administrador"] },
  { ruta: "/admin/aulas", texto: "Administrar aulas", icono: "⚙", roles: ["administrador"] },
  { ruta: "/admin/usuarios", texto: "Usuarios y roles", icono: "☺", roles: ["administrador"] },
];

export default function Marco() {
  const { usuario, salir } = useSesion();
  const navegar = useNavigate();
  const opciones = MENU.filter((opcion) => opcion.roles.includes(usuario.rol));

  async function cerrarSesion() {
    await salir();
    navegar("/ingreso");
  }

  return (
    <div className="app">
      <aside className="lateral">
        <NavLink className="marca" to="/">
          <span className="marca__icono" aria-hidden="true">a</span>
          <span className="marca__texto">aula <small>ReservaFESC</small></span>
        </NavLink>

        <nav className="menu" aria-label="Menú principal">
          <p className="menu__titulo sobretitulo">Menú principal</p>
          <ul className="menu__lista">
            {opciones.map((opcion) => (
              <li key={opcion.ruta}>
                <NavLink
                  to={opcion.ruta}
                  end
                  className={({ isActive }) => `menu__enlace${isActive ? " menu__enlace--activo" : ""}`}
                >
                  <span className="menu__icono" aria-hidden="true">{opcion.icono}</span>
                  {opcion.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="usuario">
          <span className="avatar" aria-hidden="true">{iniciales(usuario.nombre)}</span>
          <div>
            <p className="usuario__nombre">{usuario.nombre}</p>
            <p className="usuario__rol">{ROLES[usuario.rol]}</p>
          </div>
        </div>
      </aside>

      <main className="principal" id="contenido">
        <div className="barra-superior">
          <p className="sobretitulo migas">{usuario.correo}</p>
          <div className="barra-superior__acciones">
            <SelectorTema />
            <button className="boton-contorno" type="button" onClick={cerrarSesion}>Cerrar sesión</button>
          </div>
        </div>
        <Outlet />
      </main>

      <footer className="pie-movil">
        <p>{usuario.nombre} · {ROLES[usuario.rol]}</p>
      </footer>
    </div>
  );
}
