import React from 'react';
import { View, Text, Image, TouchableHighlight, TextInput, StyleSheet, Alert,KeyboardAvoidingView,Platform,ImageBackground, TouchableWithoutFeedback, Keyboard } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import {useAuth} from "../API/context/AuthContext"




const icon = require('../assets/LogoOficial1.png');


export function Login() {
  
  const {login} = useAuth()

  const insets = useSafeAreaInsets();
  const [correo, setCorreo] = React.useState(''); 
  const [password, setPassword] = React.useState(''); 

  const router = useRouter();

const inicioSesion = async () => {
  if (!correo.trim() || !password.trim()) {
    Alert.alert("Campos vacíos", "No puede haber campos vacíos");
    return;
  }

  const result = await login(correo, password);

  if (result.success) {
    router.push("/tabs/Mapa");
  } else {
    Alert.alert("Error", result.message);
  }
};

const [keyboardVisible, setKeyboardVisible] = useState(false);

useEffect(() => {
  const show = Keyboard.addListener("keyboardDidShow", () =>
    setKeyboardVisible(true)
  );
  const hide = Keyboard.addListener("keyboardDidHide", () =>
    setKeyboardVisible(false)
  );

  return () => {
    show.remove();
    hide.remove();
  };
}, []);

  

  return (


    
  <KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === "ios" ? "padding" : "height"}
>
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={{ flex: 1 }}>
      <LinearGradient
        colors={["#98c1d9", "#e0fbfc"]}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flex: 1,
            paddingTop: insets.top +50,
            paddingBottom: insets.bottom + 70,
          }}
        >
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              flex: 1,
            }}
          >
            {!keyboardVisible && (
            <Image
            
              source={icon}
              style={{
              width: keyboardVisible ? 200 : 350,
              height: keyboardVisible ? 250 : 450,
              resizeMode: "contain",
              }}
            />
            )}

          </View>

          <View
            style={{
              flex: 2,
              justifyContent: "center",
              alignItems: "center",
              paddingHorizontal: 20,
              
            }}
          >
            <Text style={styles.text}>Correo</Text>
            <TextInput
              style={styles.input}
              placeholder="Favor de ingresar correo"
              placeholderTextColor="#293241"
              value={correo}
              onChangeText={setCorreo}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={styles.text}>Contraseña</Text>
            <TextInput
              style={styles.input}
              placeholder="Favor de ingresar la contraseña"
              placeholderTextColor="#293241"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Link href="../Correo">  
            <Text style={styles.textLink}>¿Olvidaste tu contraseña?</Text>
            </Link>

            <TouchableHighlight
              style={styles.botones}
              onPress={inicioSesion}
            >
              <Text style={styles.textoBoton}>Iniciar Sesión</Text>
            </TouchableHighlight>
          </View>
        </View>
      </LinearGradient>
    </View>
  </TouchableWithoutFeedback>
</KeyboardAvoidingView>

      
    
    
  );
}


const styles = StyleSheet.create({
  botones: {
    marginTop: 20,
    height: 50,
    backgroundColor: '#ee6c4d',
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
    fontSize: 26,
    marginBottom: 10,
    color: '#293241',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#000000',
  },
  input: {
    height: 60,
    marginBottom: 20,
    borderWidth: 2,
    padding: 10,
    width: '100%',
    borderRadius: 7,
    borderColor: '#293241',
    borderWidth: 3,
    color: '#293241',
    fontSize: 18,
    fontWeight: '500',
  },
  textLink:{
    color: '#033f63',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    paddingTop: 15,
  }
 
});





