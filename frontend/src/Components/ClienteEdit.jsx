import { useState, useEffect } from "react";
import api from "../api";

export default function ClienteEdit({ cliente, onUpdated, onCancel }) {
  const [nome, setNome] = useState(cliente?.Nome || "");
  const [idade, setIdade] = useState(cliente?.Idade || "");
  const [uf, setUf] = useState(cliente?.UF || "");

  useEffect(() => {
    if (cliente) {
      setNome(cliente.Nome);
      setIdade(cliente.Idade);
      setUf(cliente.UF);
    }
  }, [cliente]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/clientes/${cliente.ID}`, { Nome: nome, Idade: idade, UF: uf });
    onUpdated();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Editar Cliente</h2>
      <input value={nome} onChange={(e) => setNome(e.target.value)} />
      <input
        type="number"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />
      <input value={uf} onChange={(e) => setUf(e.target.value)} />
      <button type="submit">Atualizar</button>
      <button type="button" onClick={onCancel}>Cancelar</button>
    </form>
  );
}
