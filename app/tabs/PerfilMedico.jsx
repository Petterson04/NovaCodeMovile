import { View, Text, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, Keyboard,Image } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from "react";
import { Ionicons } from '@expo/vector-icons';
import  api  from "../../API/base";

const Icon= require("../../assets/LogoClaro.png");

export default function MedicalProfile() {
  const [editMode, setEditMode] = useState(false);
  const [bloodType, setBloodType] = useState('');
  const [allergies, setAllergies] = useState('');
  const [conditions, setConditions] = useState('');
  const [discapacidad, setDiscapacidad] = useState('');
  const [nss, setNss] = useState('');


  useEffect(() => {
    PerfilMedico();
  }, []);


const PerfilMedico = async () => { 
    try {
      const response = await api.get("/api/salud/me");
      console.log("Perfil médico obtenido:", response.data);
      console.log(Object.keys(response.data));

      const salud = response.data.salud || {};

      
      setBloodType(salud.sangre || '');
      setAllergies(salud.alergias || '');
      setNss(salud.nss || '');
      setConditions(salud.patologias || '');
      setDiscapacidad(salud.discapacidad || '');
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
}
  
  const editarPerfil = async () => {
    try {
      const response = await api.put("/api/salud/me", {
        sangre: bloodType,
        alergias: allergies,
        nss: nss,
        patologias: conditions,
        discapacidad: discapacidad,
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
         >
                <View style={{ alignItems: "flex-start", paddingTop:15 }}>
                          <Image
                              source={Icon}
                              style={{
                                width:  120,
                                height:  100,
                                resizeMode: "center",
                              }}
                          />
                        </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={styles.title}>Perfil Médico</Text>

        <Text style={styles.text}>Tipo de sangre</Text>
        <TextInput
          value={bloodType}
          editable={editMode}
          style={styles.input}
          onChangeText={setBloodType}
        />

        <Text style={styles.text}>Alergias</Text>
        <TextInput
          style={styles.input}
          value={allergies}
          editable={editMode}
          onChangeText={setAllergies}
        />

        <Text style={styles.text}>Número de seguro social</Text>
        <TextInput
          style={styles.input}
          value={nss}
          keyboardType="numeric"
          editable={editMode}
          onChangeText={setNss}
        />

        <Text style={styles.text}>Enfermedades</Text>
        <TextInput
          style={styles.input}
          value={conditions}
          editable={editMode}
          onChangeText={setConditions}
        />

        <Text style={styles.text}>Discapacidad</Text>
        <TextInput
          style={styles.input}
          value={discapacidad}
          editable={editMode}
          onChangeText={setDiscapacidad}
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
      </View>
    </LinearGradient>
    </TouchableWithoutFeedback>
  );
}

export const styles = StyleSheet.create({ 
  
  botones: {
    marginTop: 5, 
    height: 50,
    backgroundColor: '#ee6c4d', 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderRadius: 10, 
    width: '60%', }, 
  
  textoBoton: { 
    color: '#FFFFFF',
    fontSize: 18, 
    fontWeight: 'bold', }, 
  
  text:{
    fontSize: 26, 
    marginBottom: 5, 
    color: '#293241', }, 
  
  title: { 
    fontSize: 30, 
    fontWeight: 'bold', 
    marginBottom: 25, 
    color: '#000000', }, 
  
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
    fontWeight: '500', }, 
  
  textLink:{ 
      color: '#ffffff', 
      marginTop: 10, 
      fontSize: 16, 
      fontWeight: 'bold', 
      textDecorationLine: 'underline', } 
    
    
});