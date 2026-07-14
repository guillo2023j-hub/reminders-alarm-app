# Recordatorios con Alarma - Guía de Desarrollo

## 📋 Estructura del Proyecto

```
reminders-alarm-app/
├── App.js                          # Componente principal
├── app.json                        # Configuración de Expo
├── package.json                    # Dependencias
├── src/
│   ├── screens/
│   │   ├── RemindersScreen.js     # Pantalla de listado de recordatorios
│   │   └── AddReminderScreen.js   # Pantalla para crear/editar recordatorios
│   └── utils/
│       └── notificationService.js # Servicio de notificaciones
└── assets/                         # Imágenes e íconos
```

## 🚀 Cómo Ejecutar

### Prerequisitos
- Node.js (v14 o superior)
- npm o yarn
- Expo CLI: `npm install -g expo-cli`

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/guillo2023j-hub/reminders-alarm-app.git
cd reminders-alarm-app

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npx expo start
```

### En tu dispositivo

- **iOS**: Presiona `i` para abrir en iPhone Simulator o usa la app Expo Go
- **Android**: Presiona `a` para abrir en emulador o escanea el código QR con Expo Go
- **Web**: Presiona `w` para abrir en el navegador

## ✨ Características Principales

### 1. **Crear Recordatorios**
- Ingresa título (requerido)
- Añade descripción (opcional)
- Selecciona fecha y hora
- El recordatorio se guarda automáticamente

### 2. **Notificaciones Automáticas**
- Cuando llega la hora del recordatorio, se muestra una notificación
- Incluye sonido de alarma
- Se puede tocar la notificación para abrir la app

### 3. **Gestionar Recordatorios**
- Ver lista de todos los recordatorios
- Editar un recordatorio existente
- Eliminar recordatorios con confirmación

### 4. **Persistencia de Datos**
- Los recordatorios se guardan en AsyncStorage
- Los datos persisten incluso si cierras la app

## 📱 Componentes Principales

### RemindersScreen
- Muestra la lista de recordatorios
- Opciones para editar y eliminar
- Interfaz limpia y amigable

### AddReminderScreen
- Formulario para crear/editar recordatorios
- Selectores de fecha y hora intuitivos
- Validación de datos

## 🔧 Tecnologías Utilizadas

- **React Native**: Framework multiplataforma
- **Expo**: Herramientas y servicios
- **AsyncStorage**: Almacenamiento local
- **expo-notifications**: Sistema de notificaciones
- **React Navigation**: Navegación entre pantallas

## 📦 Dependencias Principales

```json
{
  "expo": "~51.0.0",
  "expo-notifications": "~0.28.0",
  "react-native": "0.74.0",
  "react-navigation": "^6.1.9",
  "@react-native-async-storage/async-storage": "~1.23.1"
}
```

## 🐛 Troubleshooting

### Las notificaciones no funcionan
- Verifica que diste permisos en la app
- Comprueba que la fecha/hora es futura
- Reinicia Expo

### Los recordatorios no se guardan
- Verifica permisos de almacenamiento
- Abre la consola para ver errores
- Limpia AsyncStorage: `AsyncStorage.clear()`

## 🎨 Personalización

Puedes personalizar:
- Colores en los archivos de estilos
- Íconos desde `@expo/vector-icons`
- Notificaciones en `notificationService.js`
- Tema de la app en `app.json`

## 📄 Licencia

MIT © guillo2023j-hub

## 📞 Soporte

Para reportar bugs o sugerir mejoras, crea un issue en GitHub.

---

**¡Disfruta tu app de Recordatorios! 🎉**