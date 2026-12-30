// Mapa de pantallas y rutas. Las rutas dentro de RutaProtegida exigen sesión;
// las de administración, además, el rol de administrador (HU04).
import { Route, Routes } from "react-router";
import Marco from "./componentes/Marco.jsx";
import RutaProtegida from "./componentes/RutaProtegida.jsx";
import Ingreso from "./paginas/Ingreso.jsx";
import Aulas from "./paginas/Aulas.jsx";
import NuevaReserva from "./paginas/NuevaReserva.jsx";
import MisReservas from "./paginas/MisReservas.jsx";
import Pendientes from "./paginas/admin/Pendientes.jsx";
import AdministrarAulas from "./paginas/admin/AdministrarAulas.jsx";
import Usuarios from "./paginas/admin/Usuarios.jsx";
import NoEncontrada from "./paginas/NoEncontrada.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/ingreso" element={<Ingreso />} />
      <Route element={<RutaProtegida />}>
        <Route element={<Marco />}>
          <Route index element={<Aulas />} />
          <Route path="reservar" element={<NuevaReserva />} />
          <Route path="mis-reservas" element={<MisReservas />} />
          <Route element={<RutaProtegida roles={["administrador"]} />}>
            <Route path="admin/pendientes" element={<Pendientes />} />
            <Route path="admin/aulas" element={<AdministrarAulas />} />
            <Route path="admin/usuarios" element={<Usuarios />} />
          </Route>
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Route>
    </Routes>
  );
}
