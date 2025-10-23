import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import styles from '../styles/styles';

export default function AddProjectScreen({ navigation }) {
  const [project, setProject] = useState('');
  const [month, setMonth] = useState('');

  const handleAdd = () => {
    if (project && month) {
      navigation.navigate('Home', {
        newProject: { title: `${project} — ${month}` },
      });

      Alert.alert(' Projeto adicionado!', `${project} — ${month}`);
      setProject('');
      setMonth('');
    } else {
      Alert.alert('Atenção', 'Preencha o nome e o mês do projeto.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerAdd}>
        <Text style={styles.title}> Adicionar Novo Projeto</Text>
        <Text style={styles.subtitle}>Informe o nome e o mês de realização</Text>
      </View>

      <View style={styles.formBlock}>
        <Text style={styles.label}>Nome do Projeto:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Mostra de Inovação"
          value={project}
          onChangeText={setProject}
          placeholderTextColor="#a38bdb"
        />

        <Text style={styles.label}>Mês de Realização:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Novembro"
          value={month}
          onChangeText={setMonth}
          placeholderTextColor="#a38bdb"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleAdd}>
          <Text style={styles.saveButtonText}> Salvar Projeto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>← Voltar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
