import {View, Text, StyleSheet, TouchableHighlight, FlatList, TouchableOpacity} from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import React from "react";
import { Link } from "expo-router";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";





const contacts = [
  { id: '1', name: 'Juan Pérez', phone: '1234567890', relation: 'Hermano' },
  { id: '2', name: 'María López', phone: '0987654321', relation: 'Amiga' },
    { id: '3', name: 'Carlos Sánchez', phone: '5555555555', relation: 'Padre' },
    { id: '4', name: 'Ana Gómez', phone: '4444444444', relation: 'Madre' },

]

const ContactCard = ({ name, phone, relation }) => {
  return (
    <TouchableOpacity style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text>{relation}</Text>
      <Text>{phone}</Text>
    </TouchableOpacity>
  )
} 

export default function ContactosEmergencia() { 
    const insets = useSafeAreaInsets();
    return (
        <LinearGradient
      colors={['#004AAD', '#ffffff']}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
        
      <View style={{ flex: 1, paddingTop: insets.top + 100,  marginHorizontal: 15 }}>
        <Text style={styles.title}>Contactos de Emergencia</Text>

        <FlatList
          
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ContactCard name={item.name} phone={item.phone} relation={item.relation} />
          )}
        />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TouchableHighlight style={styles.botones}
            onPress={
                ()=>{
                    router.push('/NuevoContacto');
                }
            }
        >
          <Text style={styles.textoBoton}>Agregar Contacto</Text>
        </TouchableHighlight>
      </View>
    </LinearGradient>
  )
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

