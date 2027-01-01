// Lee el color de los gráficos de las variables CSS y lo vuelve a leer al cambiar de tema.
// Cada tema tiene su propio tono, validado contra su fondo (no es una inversión automática).
import { useEffect, useState } from "react";

const leer = () => {
  const estilos = getComputedStyle(document.documentElement);
  return {
    marca: estilos.getPropertyValue("--color-grafico").trim(),
    texto: estilos.getPropertyValue("--color-texto-suave").trim(),
    rejilla: estilos.getPropertyValue("--color-borde").trim(),
    superficie: estilos.getPropertyValue("--color-superficie").trim(),
  };
};

export default function useColorGrafico() {
  const [colores, setColores] = useState(leer);
  useEffect(() => {
    const observador = new MutationObserver(() => setColores(leer()));
    observador.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    return () => observador.disconnect();
  }, []);
  return colores;
}
