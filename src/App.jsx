import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Form } from "./components/form";
import { Lista } from "./components/lista";

export const App = () => {
  const [array, setarray] = useState([]);
  const agregar = (texto) => {
    setarray([
      ...array,
      {
        id: Date.now(),
        nombre: texto,
        tarea: true,
      },
    ]);
  };
  const eliminar = (id) => {
    const nuevo = array.filter((item) => item.id !== id);
    setarray(nuevo);
  };
  const cambiar = (id) => {
    setarray(
      array.map((item) =>
        item.id === id ? {...item, tarea: !item.tarea} : item
      )
    );
  };
  return (
    <>
      <h1>Formulario corriendo</h1>
      <Form agregar={agregar}></Form>
      <Lista lista={array} eliminar={eliminar} cambiar={cambiar}></Lista>
    </>
  );
};
