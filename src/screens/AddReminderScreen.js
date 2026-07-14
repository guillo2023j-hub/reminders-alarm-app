import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Ionicons } from '@expo/vector-icons';

export default function AddReminderScreen({ navigation, route }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (route.params?.reminder) {
      const reminder = route.params.reminder;
      setTitle(reminder.title);
      setDescription(reminder.description);
      setDate(new Date(reminder.dateTime));
      setEditingId(reminder.id);
    }
  }, [route.params?.reminder]);

  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      const newDate = new Date(date);
      newDate.setFullYear(selectedDate.getFullYear());
      newDate.setMonth(selectedDate.getMonth());
      newDate.setDate(selectedDate.getDate());
      setDate(newDate);
    }
  };

  const handleTimeChange = (event, selectedTime) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }
    if (selectedTime) {
      const newDate = new Date(date);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setDate(newDate);
    }
  };

  const saveReminder = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Por favor ingresa un título');
      return;
    }

    if (date <= new Date()) {
      Alert.alert('Error', 'La fecha y hora deben ser en el futuro');
      return;
    }

    try {
      let reminders = [];
      const existingReminders = await AsyncStorage.getItem('reminders');
      if (existingReminders) {
        reminders = JSON.parse(existingReminders);
      }

      if (editingId) {
        // Actualizar recordatorio existente
        reminders = reminders.map((r) =>
          r.id === editingId
            ? { ...r, title, description, dateTime: date.toISOString() }
            : r
        );
      } else {
        // Crear nuevo recordatorio
        const newReminder = {
          id: Date.now().toString(),
          title,
          description,
          dateTime: date.toISOString(),
        };
        reminders.push(newReminder);
      }

      await AsyncStorage.setItem('reminders', JSON.stringify(reminders));

      // Programar notificación
      const secondsUntilReminder = Math.floor((date - new Date()) / 1000);
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body: description,
          sound: 'default',
          badge: 1,
        },
        trigger: {
          seconds: secondsUntilReminder,
        },
      });

      Alert.alert(
        'Éxito',
        editingId ? 'Recordatorio actualizado' : 'Recordatorio creado',
        [
          {
            text: 'OK',
            onPress: () => {
              resetForm();
              navigation.navigate('Recordatorios');
            },
          },
        ]
      );
    } catch (error) {
      console.error('Error al guardar:', error);
      Alert.alert('Error', 'No se pudo guardar el recordatorio');
    }
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDate(new Date());
    setEditingId(null);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.form}>
        {/* Título */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Título *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ingresa el título del recordatorio"
            value={title}
            onChangeText={setTitle}
            placeholderTextColor="#CCC"
          />
        </View>

        {/* Descripción */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Ingresa una descripción (opcional)"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            placeholderTextColor="#CCC"
          />
        </View>

        {/* Fecha */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Fecha *</Text>
          <TouchableOpacity
            style={styles.dateTimeButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar" size={20} color="#007AFF" />
            <Text style={styles.dateTimeText}>{formatDate(date)}</Text>
          </TouchableOpacity>
        </View>

        {/* Hora */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Hora *</Text>
          <TouchableOpacity
            style={styles.dateTimeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <Ionicons name="time" size={20} color="#007AFF" />
            <Text style={styles.dateTimeText}>{formatTime(date)}</Text>
          </TouchableOpacity>
        </View>

        {/* Botones de acción */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={saveReminder}>
            <Ionicons name="checkmark" size={20} color="#FFF" />
            <Text style={styles.saveButtonText}>
              {editingId ? 'Actualizar' : 'Guardar'}
            </Text>
          </TouchableOpacity>

          {editingId && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                resetForm();
                navigation.navigate('Recordatorios');
              }}
            >
              <Ionicons name="close" size={20} color="#666" />
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Date Picker */}
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          minimumDate={new Date()}
        />
      )}

      {/* Time Picker */}
      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleTimeChange}
          is24Hour={true}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  form: {
    padding: 20,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    borderColor: '#DDD',
    borderWidth: 1,
    color: '#000',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  dateTimeButton: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#007AFF',
    borderWidth: 1.5,
  },
  dateTimeText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    borderColor: '#DDD',
    borderWidth: 1,
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
});