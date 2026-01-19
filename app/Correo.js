import {View, Text, TextInput, TouchableHighlight, Image, StyleSheet} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { LinearGradient } from "expo-linear-gradient"
import { Link } from "expo-router"
import React from "react"

 const Icon= require ("../assets/LogoClaro.png")
 const Imagen= require ("../assets/RecuperarContra.png")

 export default function CorreoView(){
    const insets = useSafeAreaInsets();
    const [correo, setCorreo] = React.useState("");

    return(
<LinearGradient 
    colors={["#98c1d9", "#e0fbfc"]}
    style={{flex:1}}
    
>
        <View style={{alignItems: "flex-start", justifyContent: "flex-start"}}>
            <Image 
                source={Icon}
                style={{width: "40%", height: "50%", resizeMode: "center", marginLeft: 20, flex:2}}
            />
        </View >

        <View style={{alignContent: "center", alignItems: "center", flex:3}}>
            <Image 
                source={Imagen}
                style={{width: "40%", height: "40%", resizeMode: "contain"}}
            />
            <Text style={styles.text}>
               Insertar correo para mandar codigo de verificacion
            </Text>

        </View>
</LinearGradient>    
 )
}



const styles = StyleSheet.create({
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
    fontSize: 26,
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
    borderColor: '#293241',
    borderWidth: 3,
    color: '#293241',
    fontSize: 18,
    fontWeight: '500',
  },
  textLink:{
    color: '#033f63',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    paddingTop: 15,
  }
 
});





