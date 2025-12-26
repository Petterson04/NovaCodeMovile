import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Login } from './Views/Login';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  return (
    <SafeAreaProvider>
    <View style={styles3.container}>
      <StatusBar style="auto" />
      <Login />
    </View>
    </SafeAreaProvider>
  );
}

const styles3 = StyleSheet.create({
  container: {
    flex: 1,
    
  },
});
