// Crear, editar y desactivar aulas (HU11, RN-07).
import { useCallback, useEffect, useState } from "react";
import { api } from "../../servicios/api.js";
import Encabezado from "../../componentes/Encabezado.jsx";
import Mensaje from "../../componentes/Mensaje.jsx";

const NUEVA = { nombre: "", capacidad: "", ubicacion: "" };

function FormularioAula({ inicial, textoBoton, alGuardar, alCancelar }) {
  const [datos, setDatos] = useState(inicial);
  const [error, setError] = useState("");
  const id = inicial.id ?? "nueva";
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  async function enviar(evento) {
    evento.preventDefault();
    const capacidad = Number(datos.capacidad);
    if (!datos.nombre.trim()) return setError("El nombre es obligatorio.");
    if (!Number.isInteger(capacidad) || capacidad < 1) return setError("La capacidad debe ser un entero mayor que 0.");
    try {
      await alGuardar({ nombre: datos.nombre.trim(), capacidad, ubicacion: datos.ubicacion.trim() });
      setError("");
      if (!inicial.id) setDatos(NUEVA);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <form className="formulario formulario--linea" onSubmit={enviar} noValidate>
      <div>
        <label className="formulario__etiqueta" htmlFor={`nombre-${id}`}>Nombre</label>
        <input className="formulario__campo" id={`nombre-${id}`} name="nombre" value={datos.nombre} onChange={cambiar} />
      </div>
      <div>
        <label className="formulario__etiqueta" htmlFor={`capacidad-${id}`}>Capacidad</label>
        <input className="formulario__campo" id={`capacidad-${id}`} name="capacidad" type="number" min="1"
          value={datos.capacidad} onChange={cambiar} />
      </div>
      <div>
        <label className="formulario__etiqueta" htmlFor={`ubicacion-${id}`}>Ubicación</label>
        <input className="formulario__campo" id={`ubicacion-${id}`} name="ubicacion" value={datos.ubicacion} onChange={cambiar} />
      </div>
      <div className="formulario--linea__botones">
        <button className="boton boton--pequeno" type="submit">{textoBoton}</button>
        {alCancelar && <button className="boton-contorno boton--pequeno" type="button" onClick={alCancelar}>Cancelar</button>}
      </div>
      <div className="formulario--linea__mensaje"><Mensaje>{error}</Mensaje></div>
    </form>
  );
}

export default function AdministrarAulas() {
  const [aulas, setAulas] = useState([]);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState("");
  const [aviso, setAviso] = useState("");

  const cargar = useCallback(() => {
    api("/api/aulas?todas=1").then(setAulas).catch((e) => setError(e.message));
  }, []);
  useEffect(cargar, [cargar]);

  async function crear(datos) {
    const aula = await api("/api/aulas", { metodo: "POST", datos });
    setAviso(`Aula ${aula.nombre} creada.`);
    cargar();
  }

  async function guardar(id, datos) {
    const aula = await api(`/api/aulas/${id}`, { metodo: "PUT", datos });
    setAviso(`Aula ${aula.nombre} actualizada.`);
    setEditando(null);
    cargar();
  }

  async function cambiarActiva(aula) {
    setError("");
    try {
      await api(`/api/aulas/${aula.id}`, { metodo: "PUT", datos: { activa: !aula.activa } });
      setAviso(aula.activa
        ? `Aula ${aula.nombre} desactivada: ya no se puede reservar, pero conserva su historial.`
        : `Aula ${aula.nombre} activada.`);
      cargar();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <Encabezado titulo="Administrar aulas" descripcion="Las aulas no se borran: se desactivan y conservan su historial." />
      <section className="panel" aria-labelledby="titulo-nueva">
        <h2 id="titulo-nueva">Nueva aula</h2>
        <FormularioAula inicial={NUEVA} textoBoton="Crear aula" alGuardar={crear} />
      </section>

      <Mensaje>{error}</Mensaje>
      <Mensaje tipo="exito">{aviso}</Mensaje>

      <ul className="filas">
        {aulas.map((aula) => (
          <li key={aula.id} className={`fila panel${aula.activa ? "" : " fila--inactiva"}`}>
            {editando === aula.id ? (
              <FormularioAula inicial={{ ...aula, capacidad: String(aula.capacidad) }} textoBoton="Guardar"
                alGuardar={(datos) => guardar(aula.id, datos)} alCancelar={() => setEditando(null)} />
            ) : (
              <>
                <div className="fila__principal">
                  <p className="fila__titulo">Aula {aula.nombre}</p>
                  <p className="texto-suave">{aula.capacidad} puestos · {aula.ubicacion || "Sin ubicación"}</p>
                </div>
                <div className="fila__acciones">
                  <span className={`insignia insignia--${aula.activa ? "aprobada" : "cancelada"}`}>
                    {aula.activa ? "Activa" : "Desactivada"}
                  </span>
                  <button className="boton-contorno boton--pequeno" type="button" onClick={() => setEditando(aula.id)}>Editar</button>
                  <button className="boton-contorno boton--pequeno" type="button" onClick={() => cambiarActiva(aula)}>
                    {aula.activa ? "Desactivar" : "Activar"}
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
