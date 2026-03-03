import React from "react";
import { useState } from "react";
import {View, Text,TouchableOpacity, StyleSheet, TextInput, Image, Keyboard, TouchableWithoutFeedback} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from "expo-router";
import { LinearGradient } from 'expo-linear-gradient';
import api from "../API/base";
import {useAuth} from "../API/context/AuthContext"





const Icon= require("../assets/LogoClaro.png");

export default function Perfil() { 
    const {logout} = useAuth()
    const insets = useSafeAreaInsets();
    const [editMode, setEditMode] = useState(false)
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [edad,setEdad] =useState('')
    const [telefono, setTelefono] = useState('')
    const [pwd, setPwd] = useState('')


    const obtenerPerfil = async () => {
      try {
          const response = await api.get("/api/auth/me")
          
          const data = response.data.usuario || {};

          console.log("Perfil obtenido:", data);
          setNombre(data.nombres || '');
          setEdad(data.edad?.toString() || '');
          setEmail(data.correo || '');
          setTelefono(data.telefono || '');
          setPwd(data.pwd || '');

          


    }catch(errore){
      console.error("Error fetching profile:", errore);
    }
  };
    React.useEffect(() => {
      obtenerPerfil();
    }, []);

    const editarPerfil = async () => {
      try {
        const response = await api.put("/api/auth/me", 
          
          {
            
            nombres: nombre,
            telefono: telefono,
            edad: edad,
            correo: email,
            pwd: pwd,

          });
        console.log("Perfil actualizado:", response.data);
      } catch (error) {
        console.error("Error updating profile:", error);
      }
    };
    



    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <LinearGradient
        colors={["#98c1d9", "#e0fbfc"]}
        style={{ flex: 1 }}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        >
              <View style={{ alignItems: "flex-start", paddingTop:15 }}>
                <Image
                    source={Icon}
                    style={{
                      width:  120,
                      height:  70,
                      resizeMode: "center",
                    }}
                />
              </View>

        <TouchableOpacity
                onPress={() => router.back()}
                style={{
                    
                    paddingLeft: 15,
            }}
    >
      
                <Ionicons name="arrow-back" size={35} color="#fff" />
    </TouchableOpacity>
   

    
    
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',  marginHorizontal: 20, paddingBottom: insets.bottom + 50 }}>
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
            keyboardType="numeric"
            placeholder="Edad"  
            />    
            <Text style={styles.text}>telefono:</Text>
            <TextInput
            style={styles.input}
            value={telefono}
            onChangeText={setTelefono}
            editable={editMode}
            keyboardType="numeric"
            placeholder="Telefono"
            />
           

            <TouchableOpacity
                onPress={() => {
                    if (editMode) {
                        editarPerfil();
                    }
                    setEditMode(!editMode);
                }}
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
              onPress={() => 
                logout().then(() =>
                router.replace('/')
            )
              }
            >
              <Text style={styles.textoBoton}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </View>
        </LinearGradient>
      </TouchableWithoutFeedback>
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
    color: '#293241',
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


