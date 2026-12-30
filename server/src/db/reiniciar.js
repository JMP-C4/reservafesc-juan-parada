// Crea la base desde cero: ejecuta esquema.sql y carga los datos de prueba.
// Lo usan el comando "npm run db:crear" y las pruebas automáticas.
import { readFile } from "node:fs/promises";
import { enTransaccion } from "./pool.js";
import { sembrar } from "./semilla.js";

export async function reiniciarBase() {
  const esquema = await readFile(new URL("./esquema.sql", import.meta.url), "utf8");
  await enTransaccion(async (cliente) => {
    await cliente.query(esquema);
    await sembrar(cliente);
  });
}
