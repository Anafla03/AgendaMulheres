import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import styles from '../styles/styles';

export default function AddMeetingScreen({ navigation }) {
  const [meeting, setMeeting] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = () => {
    if (meeting && date) {
      navigation.navigate('Home', {
        newMeeting: { title: `${meeting} — ${date}` },
      });

      Alert.alert('🗓️ Reunião adicionada!', `${meeting} — ${date}`);
      setMeeting('');
      setDate('');
    } else {
      Alert.alert('Atenção', 'Preencha o nome e a data da reunião.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerAdd}>
        <Text style={styles.title}> Adicionar Nova Reunião</Text>
        <Text style={styles.subtitle}>Informe o tema e a data da reunião</Text>
      </View>

      <View style={styles.formBlock}>
        <Text style={styles.label}>Tema da Reunião:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Planejamento de Oficinas"
          value={meeting}
          onChangeText={setMeeting}
          placeholderTextColor="#a38bdb"
        />

        <Text style={styles.label}>Data:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 22/10"
          value={date}
          onChangeText={setDate}
          placeholderTextColor="#a38bdb"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleAdd}>
          <Text style={styles.saveButtonText}> Salvar Reunião</Text>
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
