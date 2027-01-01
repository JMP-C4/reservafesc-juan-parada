import { defineConfig } from "vitest/config";

// Las pruebas usan una base de datos aparte (reservafesc_pruebas), que se borra y se
// vuelve a crear antes de cada prueba.
export default defineConfig({
  test: {
    env: {
      NODE_ENV: "test",
      DATABASE_URL: process.env.DATABASE_URL_PRUEBAS
        ?? "postgres://reservafesc:reservafesc@localhost:5433/reservafesc_pruebas",
      SESSION_SECRET: "secreto-de-pruebas",
      PERMITIR_INGRESO_DESARROLLO: "true",
      DOMINIO_PERMITIDO: "fesc.edu.co",
    },
    fileParallelism: false,
    testTimeout: 15000,
  },
});
