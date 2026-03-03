import {View, Text, TextInput, TouchableHighlight, Image, StyleSheet} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { LinearGradient } from "expo-linear-gradient"
import { router, useRouter } from "expo-router"
import { Link } from "expo-router"
import React from "react"
import api from "../API/base"

 const Icon= require ("../assets/LogoClaro.png")
 const Imagen= require ("../assets/Correo.png")


export default function CorreoView() {
  const insets = useSafeAreaInsets();
  const [correo, setCorreo] = React.useState("");

  const ValidarCorreo = () => {
  if (correo.includes("@") && correo.includes(".")) {
    router.push("/RecuperarContrasena");
  } else {
    alert("Por favor ingresa un correo válido.");
  }
}

const correopost = async (navigate) => {
  try {
    const response = await api.post("/api/auth/forgot-password", {
      correo: correo
    });
    console.log("Correo enviado:", response.data);
  } catch (error) {
    console.error("Error al enviar correo:", error);
  }
}

const enviarDatos = () => {
  router.push({
    pathname: "/RecuperarContrasena",
    params: { correo: correo }
  });
}

  return (
    <LinearGradient
      colors={["#98c1d9", "#e0fbfc"]}
      style={{ flex: 1 }}
    >
      {/* LOGO */}
      <View style={{ alignItems: "flex-start", paddingTop:15 }}>
        <Image
          source={Icon}
          style={{
            width: 120,
            height: 120,
            resizeMode: "contain",
            
          }}
        />
      </View>
      

      {/* CONTENIDO */}
      <View style={{ flex: 1, alignItems: "center", padding: 20, paddingTop:75 }}>
        <Image
          source={Imagen}
          style={{ width: 200, height: 200, resizeMode: "contain", marginBottom:20 }}
        />

        <Text style={styles.text}>
          Insertar correo para mandar código de verificación
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          placeholderTextColor="#6c757d"
          keyboardType="email-address"
          value={correo}
          onChangeText={setCorreo}
        />
        <Link href="/" style={styles.textLink}>
          Regresar a inicio de sesión
        </Link>

        <TouchableHighlight style={styles.botones} 
          onPress={() => {
            correopost();
            ValidarCorreo();
            enviarDatos();
          }}
        >
          <Text style={styles.textoBoton}>Validar correo</Text>
        </TouchableHighlight>
      </View>
    </LinearGradient>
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





