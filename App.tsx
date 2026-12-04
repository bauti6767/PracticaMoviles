import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Nombre: bauti6767</Text>

      <Button
        title="Clases"
        onPress={() =>
          Alert.alert('Clases', 'Revisa tu horario de clases del día.')
        }
      />

      <Button
        title="Actividades"
        onPress={() =>
          Alert.alert(
            'Actividades',
            'Tienes prácticas y tareas pendientes por avanzar.'
          )
        }
      />

      <Button
        title="Recordatorios"
        onPress={() =>
          Alert.alert(
            'Recordatorios',
            'No olvides guardar y subir tus avances a GitHub.'
          )
        }
      />
    </View>
  );
}