import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';
import styles from '../styles/styles';

export default function HomeScreen({ navigation }) {
  const route = useRoute();

  const [meetings, setMeetings] = useState([
    { title: 'Oficinas — 22/10' },
    { title: 'Divulgação — 29/10' },
    { title: 'Avaliação — 05/11' },
    { title: 'Organização — 12/11' },
  ]);

  const [events, setEvents] = useState([
    { title: 'Robótica — Outubro' },
    { title: 'Palestra — Novembro' },
    { title: 'Feira — Dezembro' },
  ]);

  const [projects, setProjects] = useState([
    { title: 'Semana da Ciência — Agosto' },
    { title: 'Workshop Inovação — Julho' },
    { title: 'Mentoria Jovens Pesquisadoras — Junho' },
  ]);

  useEffect(() => {
    if (route.params?.newMeeting) {
      setMeetings((prev) => [...prev, route.params.newMeeting]);
    }
  }, [route.params?.newMeeting]);

  useEffect(() => {
    if (route.params?.newEvent) {
      setEvents((prev) => [...prev, route.params.newEvent]);
    }
  }, [route.params?.newEvent]);

  useEffect(() => {
    if (route.params?.newProject) {
      setProjects((prev) => [...prev, route.params.newProject]);
    }
  }, [route.params?.newProject]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
        <Text style={styles.title}>Agenda Mulheres na Ciência</Text>
        <Text style={styles.subtitle}>Organize suas reuniões, eventos e projetos</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.block}>
          <Text style={styles.sectionTitle}>Reuniões</Text>
          <View style={styles.noteBlock}>
            {meetings.map((item, index) => (
              <Text key={index} style={styles.item}>• {item.title}</Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.innerButton}
            onPress={() => navigation.navigate('AddMeeting')}
          >
            <Text style={styles.innerButtonText}>＋ Adicionar Reunião</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.block}>
          <Text style={styles.sectionTitle}>Eventos</Text>
          <View style={styles.noteBlock}>
            {events.map((item, index) => (
              <Text key={index} style={styles.item}>• {item.title}</Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.innerButton}
            onPress={() => navigation.navigate('AddEvent')}
          >
            <Text style={styles.innerButtonText}>＋ Adicionar Evento</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.rowSingle}>
        <View style={styles.blockWide}>
          <Text style={styles.sectionTitle}>Projetos Realizados</Text>
          <View style={styles.noteBlock}>
            {projects.map((item, index) => (
              <Text key={index} style={styles.item}>• {item.title}</Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.innerButton}
            onPress={() => navigation.navigate('AddProject')}
          >
            <Text style={styles.innerButtonText}>＋ Adicionar Projeto</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 - Agenda Mulheres na Ciência</Text>
      </View>
    </ScrollView>
  );
}
