import React, { useState, useEffect } from 'react';
import { TextInput, Button, StyleSheet, View } from 'react-native';
import api from '../api';

interface ClienteEditProps {
  cliente: any;
  onUpdated: () => void;
  onCancel: () => void;
}

const ClienteEdit: React.FC<ClienteEditProps> = ({ cliente, onUpdated, onCancel }) => {
  const [nome, setNome] = useState(cliente.Nome);
  const [idade, setIdade] = useState(cliente.Idade);
  const [uf, setUf] = useState(cliente.UF);

  useEffect(() => {
    if (cliente) {
      setNome(cliente.Nome);
      setIdade(cliente.Idade);
      setUf(cliente.UF);
    }
  }, [cliente]);

  const handleSubmit = async () => {
    try {
      await api.put(`/clientes/${cliente.ID}`, { Nome: nome, Idade: idade, UF: uf });
      onUpdated();
    } catch (error) {
      alert('Erro ao atualizar cliente');
    }
  };

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        value={uf}
        onChangeText={setUf}
      />
      <Button title="Atualizar" onPress={handleSubmit} />
      <Button title="Cancelar" onPress={onCancel} />
    </View>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
    paddingLeft: 8,
  },
});

export default ClienteEdit;
