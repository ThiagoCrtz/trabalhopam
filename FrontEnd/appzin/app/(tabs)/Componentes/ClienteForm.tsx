import React, { useState } from 'react';
import { TextInput, Button, StyleSheet, View } from 'react-native';
import { Picker } from '@react-native-picker/picker'; // Importe o Picker
import api from '../api';

interface ClienteFormProps {
  onSaved: () => void;
}

const ClienteForm: React.FC<ClienteFormProps> = ({ onSaved }) => {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [uf, setUf] = useState(''); // Inicial vazio, pode definir um default se quiser

  const handleSubmit = async () => {
    if (!nome || !idade || !uf) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    try {
      await api.post('/clientes', { Nome: nome, Idade: idade, UF: uf });
      setNome('');
      setIdade('');
      setUf('');
      onSaved();
    } catch (error) {
      alert('Erro ao salvar cliente');
    }
  };

  return (
    <View style={styles.formContainer}>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />
      <TextInput
        style={styles.input}
        placeholder="Idade"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={uf}
          onValueChange={(itemValue) => setUf(itemValue)}
        >
          <Picker.Item label="Selecione a UF" value="" />
          <Picker.Item label="AC" value="AC" />
          <Picker.Item label="AL" value="AL" />
          <Picker.Item label="AP" value="AP" />
          <Picker.Item label="AM" value="AM" />
          <Picker.Item label="BA" value="BA" />
          <Picker.Item label="CE" value="CE" />
          <Picker.Item label="DF" value="DF" />
          <Picker.Item label="ES" value="ES" />
          <Picker.Item label="GO" value="GO" />
          <Picker.Item label="MA" value="MA" />
          <Picker.Item label="MT" value="MT" />
          <Picker.Item label="MS" value="MS" />
          <Picker.Item label="MG" value="MG" />
          <Picker.Item label="PA" value="PA" />
          <Picker.Item label="PB" value="PB" />
          <Picker.Item label="PR" value="PR" />
          <Picker.Item label="PE" value="PE" />
          <Picker.Item label="PI" value="PI" />
          <Picker.Item label="RJ" value="RJ" />
          <Picker.Item label="RN" value="RN" />
          <Picker.Item label="RS" value="RS" />
          <Picker.Item label="RO" value="RO" />
          <Picker.Item label="RR" value="RR" />
          <Picker.Item label="SC" value="SC" />
          <Picker.Item label="SP" value="SP" />
          <Picker.Item label="SE" value="SE" />
          <Picker.Item label="TO" value="TO" />
        </Picker>
      </View>
      <Button title="Salvar" onPress={handleSubmit} />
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
  pickerContainer: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
  },
});

export default ClienteForm;
