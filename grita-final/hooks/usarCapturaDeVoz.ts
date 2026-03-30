import { Audio } from 'expo-av';
import { useEffect, useState } from 'react';

export function usarCapturaDeVoz() {
  const [nivelDeVolumen, establecerNivelDeVolumen] = useState(-160);
  const [tienePermiso, establecerTienePermiso] = useState<boolean | null>(null);

  useEffect(() => {
    let grabacion: Audio.Recording | null = null;

    async function iniciar() {
      try {
        const { status } = await Audio.requestPermissionsAsync();
        establecerTienePermiso(status === 'granted');
        
        if (status === 'granted') {
          await Audio.setAudioModeAsync({
            allowsRecordingIOS: true,
            playsInSilentModeIOS: true,
          });

          const { recording } = await Audio.Recording.createAsync(
            Audio.RecordingOptionsPresets.HIGH_QUALITY,
            (estado) => {
              if (estado.metering !== undefined) {
                establecerNivelDeVolumen(estado.metering);
              }
            },
            100
          );
          grabacion = recording;
        }
      } catch (error) {
        console.error("Error en micro:", error);
      }
    }

    iniciar();

    return () => {
      if (grabacion) {
        grabacion.stopAndUnloadAsync().catch(() => {});
      }
    };
  }, []);

  return { nivelDeVolumen, tienePermiso };
}