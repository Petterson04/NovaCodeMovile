import React from 'react';
import { View, Text, TextInput, Image, TouchableHighlight, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';
import { Keyboard } from 'react-native';
import api from "../API/base";


const icon = require('../assets/Recuperar.png');
const Icon = require ("../assets/LogoClaro.png");

export default function NuevaContraseña() {
    const insets = useSafeAreaInsets();
    const [NuevaContra, setNuevaContra] = React.useState('');
    const { Codigo } = useLocalSearchParams(); // Obtener el código y correo desde los parámetros de la ruta
    const { correo } = useLocalSearchParams();
    const [ConfirmarContra, setConfirmarContra] = React.useState(''); 



    const cambiarContraseñapost = () => {
      if (NuevaContra !== ConfirmarContra) {
        alert("Las contraseñas no coinciden. Por favor, inténtalo de nuevo.");
        return;
      }
      const response = api.post("/api/auth/reset-password", {
        correo: correo,
        codigo: Codigo,
        newPwd: NuevaContra
      })
      .then(response => {
        console.log("Contraseña cambiada:", response.data);
        alert("Contraseña cambiada exitosamente.");
        router.push('/');
      })
      .catch(error => {
        console.error("Error al cambiar la contraseña:", error);
        console.log("Correo:", correo);
        console.log("Código:", Codigo);
        console.log("Nueva Contraseña:", NuevaContra);
        alert("Error al cambiar la contraseña: " + (error.response?.data?.message || error.message));
      });
    }
    
    
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <LinearGradient
              colors={['#98c1d9', '#e0fbfc']}
              style={{ flex: 1 }}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                
              >
                <View style={{ alignItems: "flex-start", paddingTop:15 }}>
                                      <Image
                                        source={Icon}
                                        style={{
                                          width:  120,
                                          height:  120,
                                          resizeMode: "contain",
                                          
                                        }}
                                      />
                  </View>

                  <View
                                style={{
                                  flex: 1,
                                  paddingTop: 75,
                                  paddingBottom: insets.bottom + 75,
                                  
                                }}
                              >
                                
                                  <View style={{ alignItems: 'center' }}>
                                  <Image
                                    source={icon}
                                    style={{ width: 200, height: 200, resizeMode: 'contain' }}
                                  />
                                </View>
                        
                                <View
                                  style={{
                                    flex: 1,
                                    justifyContent: 'flex-start',
                                    alignItems: 'flex-start',
                                    marginTop: 15,
                                    paddingHorizontal: 20,
                                    paddingBottom: 20,
                                  }}
                                >
                                    <Text style={stylesCs.text}>Ingresa la nueva contraseña</Text>
                                  <Text style={stylesCs.text}>Nueva Contraseña:</Text>
                                  <TextInput
                                    style={stylesCs.input}
                                    placeholder='Favor de ingresar la nueva contraseña'
                                    placeholderTextColor={'black'}
                                    onChangeText={setNuevaContra}
                                    value={NuevaContra}
                                  />
                                    <Text style={stylesCs.text}>Confirmar Contraseña:</Text>
                                    <TextInput
                                    style={stylesCs.input}
                                    placeholder='Favor de confirmar la nueva contraseña'
                                    placeholderTextColor={'black'}
                                    onChangeText={setConfirmarContra}
                                    value={ConfirmarContra}
                                    />  
                                    <TouchableHighlight style={stylesCs.botones}
                                    onPress={() => {
                                    
                                        
                                        cambiarContraseñapost();
                                    }            }

                                    >
                                        
                                            <Text style={stylesCs.textoBoton}>Cambiar Contraseña</Text>
                                        
                                    </TouchableHighlight>

                                  
                                  </View>
                    </View>
              </LinearGradient>
              </TouchableWithoutFeedback>
    );
}


const stylesCs = StyleSheet.create({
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
    fontSize: 24,
    marginBottom: 10,
    color: '#293241',
    fontWeight: '500',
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
    borderColor: '#000',
    color: '#000000',
    fontSize: 18,
    fontWeight: '500',
  },
});

