import { View, Text,StyleSheet } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from "react";
import { TextInput, Button } from "react-native";
import { TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function MedicalProfile() {
    const [editMode, setEditMode] = useState(false)
    const [bloodType, setBloodType] = useState('')
  const [allergies, setAllergies] = useState('')
  const [conditions, setConditions] = useState('')
  const {discapacidad,setDiscapacidad}=useState('')
  const {nss,setNss}=useState('')
  return (
    <LinearGradient
      colors={['#004AAD', '#ffffff']}
      style={{ flex: 1 }}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={styles.title}>Perfil Medico</Text>
         
   

      <Text 
        style={styles.text}
      >Tipo de sangre</Text>
      <TextInput
        value={bloodType}
        editable={editMode}
        style={styles.input}
        onChangeText={setBloodType}
      />

      <Text 
        style={styles.text}
      >Alergias</Text>
      <TextInput
        style={styles.input}
        value={allergies}
        editable={editMode}
        onChangeText={setAllergies}
      />
      <Text style={styles.text}>Numero de seguro social</Text>
      <TextInput
        style={styles.input}
        value={nss}
        editable={editMode}
        onChangeText={setNss}
      />

       <Text
        style={styles.text}
      >Enfermedades</Text>
      <TextInput
        style={styles.input}
        value={conditions}
        editable={editMode}
        onChangeText={setConditions}
      />

      <Text style={styles.text}>Discapacidad
      </Text>        
      <TextInput
        style={styles.input}
        value={discapacidad}
        editable={editMode}
        onChangeText={setDiscapacidad}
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

    </View>
      </LinearGradient>
    
    
  );
}




export const styles = StyleSheet.create({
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
    height: 40,
    marginBottom: 20,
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
  }
});


