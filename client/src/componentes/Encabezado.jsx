// Título de cada pantalla (clase titulo-pagina del Laboratorio 3).
export default function Encabezado({ titulo, descripcion, children }) {
  return (
    <header className="titulo-pagina">
      <div className="titulo-pagina__texto">
        <h1>{titulo}</h1>
        {descripcion && <p className="texto-suave">{descripcion}</p>}
      </div>
      {children}
    </header>
  );
}
