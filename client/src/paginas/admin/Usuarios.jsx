// Usuarios y roles (HU14). El servidor impide dejar el sistema sin administrador (RN-08).
import { useCallback, useEffect, useState } from "react";
import { api } from "../../servicios/api.js";
import { useSesion } from "../../servicios/sesion.jsx";
import { ROLES } from "../../utilidades/textos.js";
import Encabezado from "../../componentes/Encabezado.jsx";
import Mensaje from "../../componentes/Mensaje.jsx";

export default function Usuarios() {
  const { usuario: yo, recargar } = useSesion();
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cargar = useCallback(() => {
    api("/api/usuarios").then(setUsuarios).catch((e) => setError(e.message));
  }, []);
  useEffect(cargar, [cargar]);

  async function cambiarRol(usuario, rol) {
    setError("");
    setAviso("");
    try {
      await api(`/api/usuarios/${usuario.id}/rol`, { metodo: "PATCH", datos: { rol } });
      setAviso(`${usuario.nombre} ahora es ${ROLES[rol].toLowerCase()}.`);
      if (usuario.id === yo.id) await recargar();   // si me quité el rol, el menú cambia
    } catch (e) {
      setError(e.message);
    }
    cargar();
  }

  return (
    <>
      <Encabezado titulo="Usuarios y roles" descripcion="Quien ingresa por primera vez queda como estudiante." />
      <Mensaje>{error}</Mensaje>
      <Mensaje tipo="exito">{aviso}</Mensaje>
      <ul className="filas">
        {usuarios.map((u) => (
          <li key={u.id} className="fila panel">
            <div className="fila__principal">
              <p className="fila__titulo">{u.nombre}{u.id === yo.id ? " (tú)" : ""}</p>
              <p className="texto-suave">{u.correo}</p>
            </div>
            <div className="fila__acciones">
              <label className="solo-lector" htmlFor={`rol-${u.id}`}>Rol de {u.nombre}</label>
              <select className="formulario__campo" id={`rol-${u.id}`} value={u.rol}
                onChange={(e) => cambiarRol(u, e.target.value)}>
                {Object.entries(ROLES).map(([valor, texto]) => <option key={valor} value={valor}>{texto}</option>)}
              </select>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
