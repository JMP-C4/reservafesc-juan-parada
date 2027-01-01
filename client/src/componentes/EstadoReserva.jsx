import { ESTADOS } from "../utilidades/textos.js";

export default function EstadoReserva({ estado }) {
  return <span className={`insignia insignia--${estado}`}>{ESTADOS[estado]}</span>;
}
