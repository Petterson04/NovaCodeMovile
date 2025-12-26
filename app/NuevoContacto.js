import { View, Text,StyleSheet, TouchableHighlight, TextInput, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { router } from 'expo-router';



export default function NuevoContacto() {
    const insets = useSafeAreaInsets();
    const {nombre,setnombre}=useState('');
    const {telefono,settelefono}=useState('');
    const {relacion,setrelacion}=useState('');
    return (
        <LinearGradient
            colors={['#004AAD', '#ffffff']}
            style={{ flex: 1 }}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
             <TouchableOpacity
                 onPress={() => router.back()}
                  style={{
                     paddingTop: insets.top + 10,
                     paddingLeft: 15,
            }}
    >
                 <Ionicons name="arrow-back" size={35} color="#fff" />
    </TouchableOpacity>
            <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center' , marginHorizontal: 20, paddingTop: 70}}>
                <Text style={styles.title}>Añadir Contacto</Text>
                <Text style={styles.text}>Nombre</Text>
                <TextInput
                    style={styles.input}
                    value={nombre}
                    onChangeText={setnombre}
                />
                <Text style={styles.text}>Teléfono</Text>
                <TextInput
                    style={styles.input}
                    value={telefono}
                    onChangeText={settelefono}
                />
                <Text style={styles.text}>Relación</Text>
                <TextInput
                    style={styles.input}
                    value={relacion}
                    onChangeText={setrelacion}
                />    
                <TouchableHighlight
                 style={styles.botones}
                 onPress={
                    () => {
                        // Aquí puedes agregar la lógica para guardar el nuevo contacto
                        router.push('/tabs/ContactosEmergencia');
                         }
                }
                 >
                    
                    <Text style={styles.textoBoton}>Guardar Contacto</Text>
                    
                </TouchableHighlight>   
            </View>
            
        </LinearGradient>
    );
}



const styles = StyleSheet.create({
  botones: {
    marginTop: 20,
    height: 50,
    backgroundColor: '#00BF63',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    width: '50%',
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
    
  },
   card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 3, // sombra android
    shadowColor: '#000', // sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,

  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
});

