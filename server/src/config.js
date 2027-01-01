// Lee las variables de entorno en un solo lugar.
import "dotenv/config";

function requerida(nombre) {
  const valor = process.env[nombre];
  if (!valor) throw new Error(`Falta la variable de entorno ${nombre} (vea .env.example)`);
  return valor;
}

const produccion = process.env.NODE_ENV === "production";

export const config = {
  puerto: Number(process.env.PORT ?? 3000),
  produccion,
  pruebas: process.env.NODE_ENV === "test",
  baseDeDatos: requerida("DATABASE_URL"),
  secretoSesion: requerida("SESSION_SECRET"),
  dominioPermitido: (process.env.DOMINIO_PERMITIDO ?? "fesc.edu.co").toLowerCase(),
  urlCliente: process.env.CLIENT_URL ?? "http://localhost:5173",
  google: {
    idCliente: process.env.GOOGLE_CLIENT_ID ?? "",
    secretoCliente: process.env.GOOGLE_CLIENT_SECRET ?? "",
    redireccion: process.env.GOOGLE_REDIRECT_URI ?? "http://localhost:3000/auth/google/callback",
  },
  // Nunca se habilita en producción, aunque la variable diga true.
  ingresoDesarrollo: !produccion && process.env.PERMITIR_INGRESO_DESARROLLO === "true",
};
