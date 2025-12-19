import React from "react"; // <- IMPORTANTE PARA JEST
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("muestra el texto Hola React", () => {
    render(<App />);
    expect(screen.getByText(/Hola React/i)).toBeInTheDocument();
});
