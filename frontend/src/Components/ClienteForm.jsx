import { useState } from "react";
import api from "../api";

export default function ClienteForm({ onSaved }) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [uf, setUf] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/clientes", { Nome: nome, Idade: idade, UF: uf });
    setNome("");
    setIdade("");
    setUf("");
    onSaved();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Novo Cliente</h2>
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        placeholder="Idade"
        type="number"
        value={idade}
        onChange={(e) => setIdade(e.target.value)}
      />
      <input
        placeholder="UF"
        value={uf}
        onChange={(e) => setUf(e.target.value)}
      />
      <button type="submit">Salvar</button>
    </form>
  );
}
