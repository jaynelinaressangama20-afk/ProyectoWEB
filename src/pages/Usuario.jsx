
import { useEffect, useState } from "react";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener usuarios");
        }
        return response.json();
      })
      .then((data) => {
        setUsuarios(data);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <h2>Cargando usuarios...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>Lista de usuarios</h1>

      {usuarios.map((usuario) => (
        <div key={usuario.id}>
          <h2>{usuario.name}</h2>
          <p>Correo: {usuario.email}</p>
          <p>Ciudad: {usuario.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default Usuarios;