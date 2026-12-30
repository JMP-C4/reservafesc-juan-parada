// Mensaje de éxito o de error con las clases del Laboratorio 4. role="alert" hace que
// los lectores de pantalla lo anuncien (RNF-06).
export default function Mensaje({ tipo = "error", titulo, children }) {
  if (!children) return null;
  return (
    <div className={`mensaje mensaje--${tipo}`} role={tipo === "error" ? "alert" : "status"}>
      {titulo && <p className="mensaje__titulo">{titulo}</p>}
      <p>{children}</p>
    </div>
  );
}
