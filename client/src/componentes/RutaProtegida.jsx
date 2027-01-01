// Protege una ruta: sin sesión lleva al ingreso; sin el rol necesario muestra
// "sin permiso". El servidor también lo comprueba (responde 403): esto solo ayuda al usuario.
import { Navigate, Outlet, useLocation } from "react-router";
import { useSesion } from "../servicios/sesion.jsx";
import SinPermiso from "../paginas/SinPermiso.jsx";

export default function RutaProtegida({ roles }) {
  const { usuario, cargando } = useSesion();
  const ubicacion = useLocation();
  if (cargando) return <p className="cargando" role="status">Cargando…</p>;
  if (!usuario) return <Navigate to="/ingreso" replace state={{ desde: ubicacion.pathname }} />;
  if (roles && !roles.includes(usuario.rol)) return <SinPermiso />;
  return <Outlet />;
}
