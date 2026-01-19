import React from 'react';
import { View, Text, TextInput, Image, TouchableHighlight, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';

const icon = require('../assets/LogoOficial1.png');

export default function NuevaContraseña() {
    const insets = useSafeAreaInsets();
    const [NuevaContra, setNuevaContra] = React.useState('');
    const [ConfirmarContra, setConfirmarContra] = React.useState(''); 
    
    return (
        <LinearGradient
              colors={['#98c1d9', '#e0fbfc']}
              style={{ flex: 1 }}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                
              >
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
                                    <TouchableHighlight style={stylesCs.botones}>
                                        <Link href="/">
                                            <Text style={stylesCs.textoBoton}>Cambiar Contraseña</Text>
                                        </Link>
                                    </TouchableHighlight>

                                  
                                  </View>
                    </View>
              </LinearGradient>
    );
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

