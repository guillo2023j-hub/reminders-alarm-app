import * as Notifications from 'expo-notifications';

// Configurar el comportamiento de notificaciones
export const setupNotificationHandler = () => {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
};

// Solicitar permisos de notificación
export const requestNotificationPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

// Programar una notificación
export const scheduleNotification = async (title, body, secondsFromNow) => {
  try {
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: 'default',
        badge: 1,
        data: {
          createdAt: new Date().toISOString(),
        },
      },
      trigger: {
        seconds: secondsFromNow,
      },
    });
    return notificationId;
  } catch (error) {
    console.error('Error al programar notificación:', error);
    return null;
  }
};

// Cancelar una notificación
export const cancelNotification = async (notificationId) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.error('Error al cancelar notificación:', error);
  }
};

// Obtener todas las notificaciones programadas
export const getScheduledNotifications = async () => {
  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Error al obtener notificaciones programadas:', error);
    return [];
  }
};