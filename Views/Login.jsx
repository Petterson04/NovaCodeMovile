import React from 'react';
import { View, Text, Image, TouchableHighlight, TextInput, StyleSheet, Alert,KeyboardAvoidingView,Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { useRouter } from 'expo-router';



const icon = require('../assets/LogoObscuro.png');

export function Login() {
  const insets = useSafeAreaInsets();
  const [correo, setCorreo] = React.useState(''); 
  const [password, setPassword] = React.useState(''); 
  const router = useRouter();
    const validarLogin = () => {
    if (!correo.trim() || !password.trim()) {
      Alert.alert(
        'Campos vacíos',
        'No puede haber campos vacíos',
        [{ text: 'OK' }]
      );
    return;
  }

  router.push('/tabs/Mapa');
};
  

  return (
  

    <LinearGradient
      colors={['#004AAD',"#ffffff"]}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View
        style={{
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        <View style={{ alignItems: 'center', marginTop: 10 }}>
          
          <Image
            source={icon}
            style={{ width: 300, height: 200, resizeMode: 'center' }}
          />
        </View>

        <View
          style={{
            flex: 1,
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            marginTop: 50,
            paddingHorizontal: 20,
          }}
        >
          <Text style={styles.text}>Correo:</Text>
          <TextInput
            style={styles.input}
            placeholder='Favor de ingresar correo'
            placeholderTextColor={'white'}
            onChangeText={setCorreo}
            value={correo}
          />

          <Text style={styles.text}>Contraseña:</Text>
          <TextInput
            style={styles.input}
            placeholder='Favor de ingresar la contraseña'
            placeholderTextColor={'white'}
            secureTextEntry={true}
            onChangeText={setPassword}
            value={password}
          />
           <Link href="../RecuperarContrasena">
            <Text style={styles.textLink }>¿Olvidaste tu contraseña?</Text>
           </Link>
          <TouchableHighlight style={styles.botones}
            onPress={
              validarLogin
            }
          >
            <Text style={styles.textoBoton}>Iniciar Sesión</Text>
            
          </TouchableHighlight>

        </View>
      </View>
    </LinearGradient>
    
  );
}


const styles = StyleSheet.create({
  botones: {
    marginTop: 20,
    height: 50,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    width: '100%',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 24,
    marginBottom: 10,
    color: '#000000',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#000000',
  },
  input: {
    height: 40,
    marginBottom: 20,
    borderWidth: 2,
    padding: 10,
    width: '100%',
    borderRadius: 7,
    borderColor: '#000',
    color: '#000000',
    fontSize: 18,
    fontWeight: '500',
  },
  textLink:{
    color: '#ffffff',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  }
});

