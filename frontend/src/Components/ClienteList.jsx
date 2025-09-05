import { useEffect, useState } from "react";
import api from "../api";

export default function ClienteList({ onEdit, onDelete }) {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    const response = await api.get("/");
    setClientes(response.data);
  };

  return (
    <div>
      <h2>Lista de Clientes</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Idade</th>
            <th>UF</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.ID}>
              <td>{c.ID}</td>
              <td>{c.Nome}</td>
              <td>{c.Idade}</td>
              <td>{c.UF}</td>
              <td>
                <button onClick={() => onEdit(c)}>Editar</button>
                <button onClick={() => onDelete(c.ID)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
