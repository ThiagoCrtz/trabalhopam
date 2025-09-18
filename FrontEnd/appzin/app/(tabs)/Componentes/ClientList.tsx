import React, { useState, useEffect } from 'react';
import { Text, View, Button, StyleSheet, ScrollView } from 'react-native';
import api from '../api';

interface ClienteListProps {
  onEdit: (cliente: any) => void;
  onDelete: (id: number) => void;
}

const ClienteList: React.FC<ClienteListProps> = ({ onEdit, onDelete }) => {
  const [clientes, setClientes] = useState<any[]>([]);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const response = await api.get('/');
      setClientes(response.data);
    } catch (error) {
      alert('Erro ao carregar a lista de clientes');
    }
  };

  return (
    <View style={styles.listContainer}>
      <Text style={styles.subTitle}>Lista de Clientes</Text>
      <ScrollView>
        {clientes.map((cliente) => (
          <View key={cliente.ID} style={styles.clientCard}>
            <View style={styles.infoContainer}>
              <Text style={styles.clientName}> {cliente.Nome}</Text>
              <Text style={styles.clientDetail}> Idade: {cliente.Idade}</Text>
              <Text style={styles.clientDetail}> UF: {cliente.UF}</Text>
            </View>

            <View style={styles.buttonGroup}>
              <View style={styles.buttonWrapper}>
                <Button title="Editar" color="#2980b9" onPress={() => onEdit(cliente)} />
              </View>
              <View style={styles.buttonWrapper}>
                <Button title="Excluir" color="#c0392b" onPress={() => onDelete(cliente.ID)} />
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 15,
    textAlign: 'center',
  },
  clientCard: {
    backgroundColor: '#fdfdfd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#dcdde1',
    shadowColor: '#aaa',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  infoContainer: {
    marginBottom: 10,
  },
  clientName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 5,
  },
  clientDetail: {
    fontSize: 15,
    color: '#555',
    marginBottom: 3,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
});

export default ClienteList;
