import { StyleSheet,View,Text,TouchableHighlight,TouchableOpacity,TextInput } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from "react";
import { Link, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from 'react-native-safe-area-context';






export default function(){
    const insets = useSafeAreaInsets();
    const[piso,setpiso]= useState("")
    const[accidente, setaccidente]= useState("")
    const[heridos,setheridos]= useState("")

    return(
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
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: insets.top + 70, marginHorizontal: 20 }}>
                    <Text style={styles.title}>Reporte de fallas</Text>
                    <Text style={styles.text}>Piso</Text>
                    <TextInput
                        value={piso}
                        style={styles.input}
                        onChangeText={setpiso}
                        placeholder="Piso"
                    ></TextInput>
                    <Text style={styles.text}>Accidente</Text>
                    <TextInput 
                        value={accidente}
                        style={styles.input}
                        onChange={setaccidente}
                        placeholder="Acccidente"
                    ></TextInput>
                    <Text style={styles.text}>Cantidad de heridos</Text>
                    <TextInput 
                        value={heridos}
                        style={styles.input}
                        onChange={setheridos}
                        placeholder="Cantidad heridos"
                    ></TextInput>
                    <TouchableHighlight
                        style={styles.botones}                         
                    >
                        <Link href="/Mapa">
                            <Text style={styles.textoBoton}>Reportar</Text>
                        </Link>
                        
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
    width: '85%',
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
    textDecorationLine: 'underline',
  }
});

