import React from "react";
import { Text, View } from "react-native"; // Por si necesitás debuguear
import { usarCapturaDeVoz } from "../../hooks/usarCapturaDeVoz";
import { ContenedorDeObraGrita } from "../contenedores/ContenedorDeObraGrita";
import { TextoParaPoemaGritado } from "../contenidos/TextoParaPoemaGritado";

const FRASES_POEMA = [
  "EN EL PRINCIPIO...",
  "TODO ERA SILENCIO",
  "UNA SOMBRA SIN NOMBRE",
  "PERO TU ALIENTO MUEVE EL AIRE",
  "TU VOZ EMPIEZA A CREAR",
  "CADA VIBRACIÓN ES UN PUENTE",
  "NO TENGAS MIEDO DE SUBIR EL TONO",
  "EL GRITO ES UN RAYO DE LUZ",
  "QUE ROMPE LA OSCURIDAD",
  "¡MÁS FUERTE!",
  "EL VACÍO SE LLENA DE TI",
  "ERES EL ECO DE TU PROPIA VERDAD",
  "LA LUZ SE VUELVE CEGADORA",
  "EL MUNDO EXISTE PORQUE GRITAS",
  "TODO ES CLARIDAD",
];

export function ControladorDeExperienciaGrita() {
  const { nivelDeVolumen, tienePermiso } = usarCapturaDeVoz();

  // -60 es silencio, -10 es un grito muy fuerte.
  const UMBRAL_SILENCIO = -30;
  const UMBRAL_GRITO_MAXIMO = -10;

  const calcularProgresoTotal = () => {
    // Si nivelDeVolumen es undefined o 0 por error del hook, evitamos el crash
    const vol = nivelDeVolumen ?? UMBRAL_SILENCIO;
    const rango = UMBRAL_GRITO_MAXIMO - UMBRAL_SILENCIO;
    const progreso = (vol - UMBRAL_SILENCIO) / rango;
    return Math.max(0, Math.min(1, progreso));
  };

  const progreso = calcularProgresoTotal();

  // Seleccionamos la frase
  const indiceFrase = Math.min(
    Math.floor(progreso * FRASES_POEMA.length),
    FRASES_POEMA.length - 1,
  );

  const fraseActual = FRASES_POEMA[indiceFrase];
  const escalaActual = 0.8 + progreso * 0.4;

  // DEBUG: Mirá la terminal de VS Code o la consola de Expo.
  // Si los números se mueven cuando hablás, el micro está OK.
  console.log(
    `Vol: ${nivelDeVolumen?.toFixed(1)} | Progreso: ${progreso.toFixed(2)} | Índice: ${indiceFrase}`,
  );

  if (tienePermiso === false)
    return (
      <View>
        <Text>Sin permiso de micro</Text>
      </View>
    );
  if (tienePermiso === null) return null; // Esperando respuesta de permisos

  return (
    <ContenedorDeObraGrita mostrarGuiaIncial={progreso < 0.1}>
      <TextoParaPoemaGritado
        contenido={fraseActual}
        // Usamos Math.max(0.1, progreso) para que la frase
        // nunca sea 100% invisible y sepas que está ahí.
        opacidad={Math.max(0.1, progreso)}
        escala={escalaActual}
      />
    </ContenedorDeObraGrita>
  );
}
