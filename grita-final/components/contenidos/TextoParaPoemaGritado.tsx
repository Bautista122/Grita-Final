import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function TextoParaPoemaGritado({ contenido, opacidad, escala }: { 
  contenido: string; 
  opacidad: number; 
  escala: number; 
}) {
  const colorTexto = opacidad < 0.3 ? '#222222' : '#ffffff'; 

  return (
    <View style={{ 
      opacity: opacidad, 
      transform: [{ scale: escala }],
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <Text style={[estilos.textoPrincipal, { color: colorTexto }]}>
        {contenido}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  textoPrincipal: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});