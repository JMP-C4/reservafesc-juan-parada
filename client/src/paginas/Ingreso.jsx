// Pantalla de ingreso (HU01, HU02). Evolución de login.html del Laboratorio 3:
// ya no pide contraseña, porque se ingresa con la cuenta institucional de Google.
import { useEffect, useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import { api } from "../servicios/api.js";
import { useSesion } from "../servicios/sesion.jsx";
import { ERRORES_INGRESO } from "../utilidades/textos.js";
import Mensaje from "../componentes/Mensaje.jsx";
import SelectorTema from "../componentes/SelectorTema.jsx";

const USUARIOS_PRUEBA = [
  ["estudiante@fesc.edu.co", "Estudiante"],
  ["docente@fesc.edu.co", "Docente"],
  ["admin@fesc.edu.co", "Administrador"],
];

export default function Ingreso() {
  const { usuario, recargar } = useSesion();
  const [parametros] = useSearchParams();
  const navegar = useNavigate();
  const [opciones, setOpciones] = useState(null);
  const [error, setError] = useState(ERRORES_INGRESO[parametros.get("error")] ?? "");

  useEffect(() => {
    api("/auth/opciones").then(setOpciones).catch((e) => setError(e.message));
  }, []);

  if (usuario) return <Navigate to="/" replace />;

  async function ingresarDePrueba(correo) {
    setError("");
    try {
      await api("/auth/desarrollo", { metodo: "POST", datos: { correo } });
      await recargar();
      navegar("/");
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main className="ingreso">
      <div className="ingreso__tema"><SelectorTema /></div>
      <section className="panel ingreso__panel" aria-labelledby="titulo-ingreso">
        <span className="marca__icono ingreso__logo" aria-hidden="true">a</span>
        <h1 id="titulo-ingreso">Ingresar a ReservaFESC</h1>
        <p className="texto-suave">Use su cuenta institucional{opciones ? ` @${opciones.dominio}` : ""}.</p>

        <Mensaje>{error}</Mensaje>

        <a className="boton ingreso__google" href="/auth/google">
          <span aria-hidden="true">G</span> Ingresar con Google
        </a>

        {opciones?.desarrollo && (
          <div className="ingreso__prueba">
            <p className="sobretitulo">Solo en desarrollo · usuarios de prueba</p>
            <div className="ingreso__botones">
              {USUARIOS_PRUEBA.map(([correo, rol]) => (
                <button key={correo} type="button" className="boton-contorno" onClick={() => ingresarDePrueba(correo)}>
                  {rol}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
