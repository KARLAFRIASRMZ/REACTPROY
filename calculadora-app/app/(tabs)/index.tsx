import React from 'react';
import { View, Text, Button, StyleSheet, Alert, TextBase, TextComponent } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import CalculatorScreen from './Calculadora'
import { Link } from 'expo-router';

export default function WelcomeScreen() {
  return (<View style={styles.container}>
    <Text style={styles.title}>BIENVENIDOS A LA APLICACION CALCULADORA</Text>
        <Link href="/(tabs)/Calculadora" style={styles.link}>
          <Text>Ir a la Calculadora</Text>
        </Link>
    </View>);
} 

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, },
  title: { fontSize: 40, marginBottom: 20, textAlign: 'center', },

  link: {
    marginTop: 15,
    paddingVertical: 15,
    fontSize: 20,
  },
});