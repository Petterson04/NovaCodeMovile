import { Tabs } from 'expo-router'
import { View, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';


export default function TabsLayout() {
    const router = useRouter()
  return (
    
    <View style={{ flex: 1 }}>
      
     <TouchableOpacity
        onPress={() => router.push('/Perfil')}
        style={{
          position: 'absolute',
          top: 50,
          right: 20,
          zIndex: 10,
          backgroundColor: '#004bad39',
          padding: 10,
          borderRadius: 50,
          elevation: 5,
       

        }}
      >
        <Ionicons name="person-circle-outline" size={35} color="#000" />
      </TouchableOpacity>

      {/* TAB MENU */}
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#000'
        }}
      >
 

        <Tabs.Screen
          name="Mapa"
          options={{
            title: 'Mapa',
            tabBarIcon: ({ color }) => (
              <Ionicons name="map" size={22} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="PerfilMedico"
          options={{
            title: 'Perfil Medico',
            tabBarIcon: ({ color }) => (
              <Ionicons name="medkit" size={22} color={color} />
            ),
          }}
        />

        <Tabs.Screen
            name="ContactosEmergencia"
            options={{
              title: 'Contactos de emergencia',
              tabBarIcon: ({ color }) => (
                <Ionicons name="call" size={22} color={color} />
              ),
            }}
          />



      </Tabs>
    </View>
  )
}
