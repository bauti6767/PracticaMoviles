import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Ejemplo</Text>
      <Text>Bienvenidos a la aplicación de nuestra institución</Text>

      <Button
        title="Oferta académica"
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Bachillerato General Unificado (BGU) y Desarrollo de Software.'
          )
        }
      />

      <Button
        title="Horarios"
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Jornada matutina de 07:00 a 13:00, de lunes a viernes.'
          )
        }
      />

      <Button
        title="Contacto"
        onPress={() =>
          Alert.alert(
            'Contacto',
            'Secretaría: info@institucion.edu.ec | Tel: (07) 280-0000'
          )
        }
      />
    </View>
  );
}