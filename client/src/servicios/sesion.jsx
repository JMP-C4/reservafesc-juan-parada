// Estado global de la sesión: quién ingresó y con qué rol. Vive en un contexto porque
// lo necesitan el menú, las rutas protegidas y varias pantallas.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, cuandoSePierdaLaSesion } from "./api.js";

const ContextoSesion = createContext(null);

export function ProveedorSesion({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);

  const recargar = useCallback(async () => {
    try {
      setUsuario(await api("/api/sesion"));
    } catch {
      setUsuario(null);
    } finally {
      setCargando(false);
    }
  }, []);

  const salir = useCallback(async () => {
    await api("/auth/salir", { metodo: "POST" }).catch(() => {});
    setUsuario(null);
  }, []);

  useEffect(() => {
    cuandoSePierdaLaSesion(() => setUsuario(null));
    recargar();
  }, [recargar]);

  return (
    <ContextoSesion.Provider value={{ usuario, cargando, recargar, salir }}>
      {children}
    </ContextoSesion.Provider>
  );
}

export function useSesion() {
  return useContext(ContextoSesion);
}
