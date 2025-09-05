import { useState } from "react";
import ClienteList from "./Components/ClienteList";
import ClienteForm from "./Components/ClienteForm";
import ClienteEdit from "./Components/ClienteEdit";
import './App.css'
import api from "./api";

export default function App() {
  const [editing, setEditing] = useState(null);
  const [reload, setReload] = useState(false);

  const handleDelete = async (id) => {
    await api.delete(`/clientes/${id}`);
    setReload(!reload);
  };

  const handleSaved = () => setReload(!reload);
  const handleUpdated = () => {
    setEditing(null);
    setReload(!reload);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Gerenciamento de Clientes</h1>

      {editing ? (
        <ClienteEdit
          cliente={editing}
          onUpdated={handleUpdated}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <ClienteForm onSaved={handleSaved} />
      )}

      <ClienteList
        key={reload}
        onEdit={(c) => setEditing(c)}
        onDelete={handleDelete}
      />
    </div>
  );
}
