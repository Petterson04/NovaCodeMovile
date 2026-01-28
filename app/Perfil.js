import { Link } from "expo-router";
import {View, Text,TouchableOpacity, StyleSheet, TextInput} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from "react";
import api from "../API/base";






export default function Perfil() { 
    const insets = useSafeAreaInsets();
    const [editMode, setEditMode] = useState(false)
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [edad,setEdad]=useState('')
    const [telefono, setTelefono] = useState('')

    
    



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
   

    
    
        <View style={{ flex: 1, justifyContent: 'Flex-start', alignItems: 'center', paddingTop: insets.top + 20, marginHorizontal: 20, paddingBottom: insets.bottom + 20 }}>
            <Text style={styles.title}>Perfil View</Text>
            <Text style={styles.text}>Nombre</Text>
            <TextInput
            style={styles.input}
            value={nombre}
            onChangeText={setNombre}
            editable={editMode}
            placeholder="Nombre"
            />
            <Text style={styles.text}>Email:</Text>
            <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            editable={editMode}
            placeholder="Email"
            />
            <Text style={styles.text}>Edad</Text>
            <TextInput
            style={styles.input}
            value={edad}
            onChangeText={setEdad}
            editable={editMode}
            placeholder="Edad"  
            />    
            <Text style={styles.text}>telefono:</Text>
            <TextInput
            style={styles.input}
            value={telefono}
            onChangeText={setTelefono}
            editable={editMode}
            placeholder="Telefono"
            />

            <TouchableOpacity
                onPress={() => setEditMode(!editMode)}
                style={styles.botones}
            >
            <Ionicons
                name={editMode ? 'save-outline' : 'create-outline'}
                size={22}
                color="#ffffff"
            />
                <Text style={styles.textoBoton}>
                    {editMode ? 'Guardar' : 'Editar'}
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cerrarSesionBoton}
              onPress={() => router.replace('/Login')}
            >
              <Text style={styles.textoBoton}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </View>
        </LinearGradient>
    );
}


const styles = StyleSheet.create({
  botones: {
    marginTop: 5,
    height: 50,
    backgroundColor: '#00BF63',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    width: '60%',
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 26,
    marginBottom: 5,
    color: '#ffffff',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#000000',
  },
  input: {
    height: 45,
    marginBottom: 15,
    borderWidth: 2,
    padding: 10,
    width: '83%',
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
  },
  cerrarSesionBoton: {
    marginTop: 20,
    height: 40,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    width: '60%',
    
    
  }
});


