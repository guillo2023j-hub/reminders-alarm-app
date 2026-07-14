import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RemindersScreen from './src/screens/RemindersScreen';
import AddReminderScreen from './src/screens/AddReminderScreen';

const Tab = createBottomTabNavigator();

// Configurar el comportamiento de notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export default function App() {
  useEffect(() => {
    // Registrar para notificaciones
    registerForNotifications();
    // Cargar recordatorios almacenados
    loadReminders();
  }, []);

  const registerForNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Se necesita permiso para mostrar notificaciones');
    }
  };

  const loadReminders = async () => {
    try {
      const reminders = await AsyncStorage.getItem('reminders');
      if (reminders) {
        scheduleNotifications(JSON.parse(reminders));
      }
    } catch (error) {
      console.error('Error al cargar recordatorios:', error);
    }
  };

  const scheduleNotifications = (reminders) => {
    reminders.forEach((reminder) => {
      const reminderDate = new Date(reminder.dateTime);
      const now = new Date();
      
      if (reminderDate > now) {
        const secondsUntilReminder = Math.floor((reminderDate - now) / 1000);
        Notifications.scheduleNotificationAsync({
          content: {
            title: reminder.title,
            body: reminder.description,
            sound: 'default',
            badge: 1,
          },
          trigger: {
            seconds: secondsUntilReminder,
          },
        });
      }
    });
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Recordatorios') {
              iconName = focused ? 'notifications' : 'notifications-outline';
            } else if (route.name === 'Agregar') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            }
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#999',
          headerShown: true,
        })}
      >
        <Tab.Screen 
          name="Recordatorios" 
          component={RemindersScreen}
          options={{ title: 'Mis Recordatorios' }}
        />
        <Tab.Screen 
          name="Agregar" 
          component={AddReminderScreen}
          options={{ title: 'Nuevo Recordatorio' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}