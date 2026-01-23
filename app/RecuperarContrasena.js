import React from 'react';
import { View, Text, TextInput, Image, TouchableHighlight, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';


const icon = require('../assets/RecuperarContra.png');
const Icon= require ("../assets/LogoClaro.png");

export default function RecuperarContraseña() {
    const insets = useSafeAreaInsets();
    const [Codigo, setCodigo] = React.useState(''); 
    
    return (
        <LinearGradient
              colors={['#e0fbfc', '#98c1d9']}
              style={{ flex: 1 }}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >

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
              <View
                style={{
                  flex: 1,
                  paddingTop: insets.top+50,
                  paddingBottom: insets.bottom+75,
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
                    <Text style={stylesCs.text}>Inserta el codigo de verificación que te llego a tu correo</Text>
                  <Text style={stylesCs.text}>Codigo:</Text>
                  <TextInput
                    style={stylesCs.input}
                    placeholder='Favor de ingresar el codigo'
                    placeholderTextColor={'black'}
                    onChangeText={setCodigo}
                    value={Codigo}
                  />  
                  <Link href="/">
                  <Text style={stylesCs.textLink}>Regresar al inicio de sesión</Text>
                  </Link>

                 
                  <TouchableHighlight style={{color: '#040076ff', marginTop: 10}}>
                    <Text style={stylesCs.textLink}>Reenviar Codigo</Text>
                  </TouchableHighlight>
                  <TouchableHighlight style={stylesCs.botones}>
                    <Link href="/NuevaContra">
                      <Text style={stylesCs.textoBoton}>Verificar Codigo</Text>
                    </Link>
                  </TouchableHighlight>
                </View>
              </View>
            </LinearGradient>
    )
}



const stylesCs = StyleSheet.create({
  botones: {
    marginTop: 20,
    height: 50,
    backgroundColor: '#293241',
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
  textLink:{
    color: '#293241',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  }
});

