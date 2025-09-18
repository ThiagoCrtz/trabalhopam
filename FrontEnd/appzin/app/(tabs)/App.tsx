import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ClienteList from './Componentes/ClientList';
import ClienteForm from './Componentes/ClienteForm';
import ClienteEdit from './Componentes/ClienteEdit';
import api from './api';

export default function App() {
  const [editing, setEditing] = useState<any | null>(null);
  const [reload, setReload] = useState(false);

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/clientes/${id}`);
      setReload(!reload);
    } catch (error) {
      alert('Erro ao excluir cliente');
    }
  };

  const handleSaved = () => setReload(!reload);

  const handleUpdated = () => {
    setEditing(null);
    setReload(!reload);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}> Gerenciamento de Clientes</Text>

      <View style={styles.section}>
        {editing ? (
          <ClienteEdit cliente={editing} onUpdated={handleUpdated} onCancel={() => setEditing(null)} />
        ) : (
          <ClienteForm onSaved={handleSaved} />
        )}
      </View>

      <View style={styles.section}>
        <ClienteList key={reload.toString()} onEdit={setEditing} onDelete={handleDelete} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#f8f9fa',
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50',
  },
  section: {
    marginBottom: 30,
  },
});
