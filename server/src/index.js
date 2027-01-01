// Punto de entrada: levanta el servidor en el puerto configurado.
import { crearApp } from "./app.js";
import { config } from "./config.js";

crearApp().listen(config.puerto, () => {
  console.log(`API de ReservaFESC en http://localhost:${config.puerto}`);
  if (config.ingresoDesarrollo) console.log("Ingreso de desarrollo habilitado en POST /auth/desarrollo");
});
