import React from "react";

export const Lista = ({ lista, eliminar, cambiar }) => {
  return (
    <>
      {lista.length == 0 ? (
        <p>
          <strong>Curso vacios</strong>
        </p>
      ) : (
        lista.map((data) => (
          <li key={data.id}>
            ID:{data.id} Nombre:{data.nombre}
            {data.tarea ? (
              <button onClick={() => cambiar(data.id)}>✅</button>
            ) : (
              <button onClick={() => eliminar(data.id)}>
                ❎(click para borrar)
              </button>
            )}
          </li>
        ))
      )}
    </>
  );
};
