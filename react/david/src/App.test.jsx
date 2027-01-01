import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("ReservaFESC en React", () => {
  it("muestra las cinco aulas desde el arreglo", () => {
    render(<App />);
    expect(screen.getAllByRole("article")).toHaveLength(5);
    expect(screen.getByRole("status")).toHaveTextContent("5 aulas");
  });

  it("filtra sin distinguir mayúsculas", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Buscar aula"), { target: { value: "b2" } });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByText("Aula B201")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 aula");
  });

  it("informa cuando no hay coincidencias", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Buscar aula"), { target: { value: "zzz" } });
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByRole("status")).toHaveTextContent("No hay aulas que coincidan.");
  });
});
