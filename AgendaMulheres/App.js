import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import AddEventScreen from './src/screens/AddEventScreen';
import AddMeetingScreen from './src/screens/AddMeetingScreen';
import AddProjectScreen from './src/screens/AddProjectScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#6a0dad' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Agenda Mulheres na Ciência' }}
        />
        <Stack.Screen
          name="AddEvent"
          component={AddEventScreen}
          options={{ title: 'Adicionar Evento' }}
        />
        <Stack.Screen
          name="AddMeeting"
          component={AddMeetingScreen}
          options={{ title: 'Adicionar Reunião' }}
        />
        <Stack.Screen
          name="AddProject"
          component={AddProjectScreen}
          options={{ title: 'Adicionar Projeto' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
