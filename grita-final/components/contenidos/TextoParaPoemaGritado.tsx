import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export function TextoParaPoemaGritado({
  contenido,
  opacidad,
  escala,
}: {
  contenido: string;
  opacidad: number;
  escala: number;
}) {
  const [desplazamientoX, setDesplazamientoX] = useState(0);

  useEffect(() => {
    if (opacidad > 0.8) {
      const fuerzaVibracion = opacidad * 8 - 4;
      setDesplazamientoX(fuerzaVibracion);
    } else {
      setDesplazamientoX(0);
    }
  }, [opacidad]);

  const colorTexto = opacidad < 0.3 ? "#222222" : "#ffffff";

  return (
    <View
      style={{
        opacity: opacidad,
        transform: [{ scale: escala }, { translateX: desplazamientoX }],
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={[estilos.textoPrincipal, { color: colorTexto }]}>
        {contenido}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  textoPrincipal: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1,
  },
});
