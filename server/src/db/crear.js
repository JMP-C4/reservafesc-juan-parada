// Uso: npm run db:crear  (borra las tablas, las crea otra vez y carga los datos de prueba)
import { pool } from "./pool.js";
import { reiniciarBase } from "./reiniciar.js";

try {
  await reiniciarBase();
  console.log("Base de datos creada con datos de prueba.");
} catch (error) {
  console.error("No se pudo crear la base:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
