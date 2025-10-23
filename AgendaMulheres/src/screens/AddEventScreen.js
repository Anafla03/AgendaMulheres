import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import styles from '../styles/styles';

export default function AddEventScreen({ navigation }) {
  const [event, setEvent] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = () => {
    if (event && date) {
      navigation.navigate('Home', {
        newEvent: { title: `${event} — ${date}` },
      });

      Alert.alert(' Evento adicionado!', `${event} — ${date}`);
      setEvent('');
      setDate('');
    } else {
      Alert.alert('Atenção', 'Preencha o nome e a data do evento.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerAdd}>
        <Text style={styles.title}> Adicionar Novo Evento</Text>
        <Text style={styles.subtitle}>Informe o nome e a data do evento</Text>
      </View>

      <View style={styles.formBlock}>
        <Text style={styles.label}>Nome do Evento:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Palestra Mulheres na Tecnologia"
          value={event}
          onChangeText={setEvent}
          placeholderTextColor="#a38bdb"
        />

        <Text style={styles.label}>Data:</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 29/10"
          value={date}
          onChangeText={setDate}
          placeholderTextColor="#a38bdb"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleAdd}>
          <Text style={styles.saveButtonText}> Salvar Evento</Text>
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
