import React from 'react';
import { View, Text,StyleSheet, TouchableHighlight, Image,} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';





const icons = require("../../assets/Mapa.jpg");

export default function HomeView() {
    const insets = useSafeAreaInsets();
    return (
             <LinearGradient
                      colors={['#033f63', '#ffffff']}
                      style={{ flex: 1 }}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        
            >
                <View style={{ flex: 1, justifyContent: 'flex-start', alignItems: 'center', paddingTop: insets.top + 150, marginHorizontal: 20 }}>
                    <Image source={icons} style={{ width: 350, height: 350, paddingBottom: 40 }}></Image>
                      <TouchableHighlight style={styles.botones}>
                        <Link href="/LevantarReporte">
                              <Text style={styles.textoBoton}> Levantar reporte</Text>
                        </Link>
                        
                      </TouchableHighlight>
                      <TouchableHighlight style={styles.botones}>
                          <Text style={styles.textoBoton}>Confirmar llegada</Text>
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

