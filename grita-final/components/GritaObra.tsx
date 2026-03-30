import { Audio } from 'expo-av';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const POEMA_TEXTO = "LO QUE CALLAMOS\nSE VUELVE PIEDRA\n\nSOLO EL GRITO\nROMPE EL MURO\n\nTU VOZ ES LUZ\nEN ESTA OSCURIDAD";

export default function GritaObra() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [volume, setVolume] = useState(-160); // Valor inicial de metering (silencio total)
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Audio.requestPermissionsAsync();
      setHasPermission(status === 'granted');
      if (status === 'granted') {
        startMonitoring(); 
      }
    })();


    return () => {
      if (recording) {
        recording.stopAndUnloadAsync();
      }
    };
  }, []);

  async function startMonitoring() {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY,
        (status) => {
          if (status.metering !== undefined) {
            setVolume(status.metering);
          }
        },
        100 
      );
      setRecording(recording);
    } catch (err) {
      console.error('Error al iniciar el monitoreo del micrófono:', err);
    }
  }

  const umbralSilencio = -60; 
  const umbralGritoMax = -10; 

  const opacityText = Math.max(0, Math.min(1, (volume - umbralSilencio) / (umbralGritoMax - umbralSilencio)));
  
  const scaleText = 0.8 + (opacityText * 0.4);

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Se necesita permiso de micrófono para esta obra.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Texto de instrucción, desaparece cuando aparece el poema */}
      <Text style={[styles.instruction, { opacity: 1 - opacityText }]}>
        Hazte escuchar...
      </Text>
      
      {/* Contenedor del poema que reacciona */}
      <View style={[styles.content, { opacity: opacityText, transform: [{ scale: scaleText }] }]}>
        <Text style={styles.poemText}>{POEMA_TEXTO}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Fondo negro total de la obra
    alignItems: 'center',
    justifyContent: 'center',
  },
  instruction: {
    color: '#333', // Gris muy oscuro, casi invisible
    fontSize: 18,
    fontStyle: 'italic',
    position: 'absolute',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  poemText: {
    color: '#fff', // Texto blanco
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
    // Efecto ligero de brillo
    textShadowColor: 'rgba(255, 255, 255, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    lineHeight: 36,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  }
});