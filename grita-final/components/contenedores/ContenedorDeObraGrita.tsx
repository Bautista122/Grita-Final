import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Propiedades = {
  children: React.ReactNode;
  mostrarGuiaIncial: boolean;
};

export function ContenedorDeObraGrita({
  children,
  mostrarGuiaIncial,
}: Propiedades) {
  return (
    <View style={estilos.lienzoNegro}>
      {mostrarGuiaIncial && (
        <Text style={estilos.etiquetaDeInstruccion}>
          Inhala... y rompe el silencio
        </Text>
      )}
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  lienzoNegro: {
    flex: 1,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },
  etiquetaDeInstruccion: {
    color: "#222222",
    position: "absolute",
    fontSize: 16,
    letterSpacing: 1,
    bottom: 100,
  },
});
