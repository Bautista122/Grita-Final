import { usarCapturaDeVoz } from '../../hooks/usarCapturaDeVoz';
import { ContenedorDeObraGrita } from '../contenedores/ContenedorDeObraGrita';
import { TextoParaPoemaGritado } from '../contenidos/TextoParaPoemaGritado';

export function ControladorDeExperienciaGrita() {
  const { nivelDeVolumen, tienePermiso } = usarCapturaDeVoz();

  const UMBRAL_SILENCIO = -60; 
  const UMBRAL_GRITO_MAXIMO = -15; 
  
  const calcularVisibilidad = () => {
    const rango = UMBRAL_GRITO_MAXIMO - UMBRAL_SILENCIO;
    const progreso = (nivelDeVolumen - UMBRAL_SILENCIO) / rango;
    return Math.max(0, Math.min(1, progreso));
  };
  
  const opacidadActual = calcularVisibilidad();
  const escalaActual = 0.5 + (opacidadActual * 0.5); 

  console.log("Voz:", nivelDeVolumen.toFixed(0), "Opacidad:", opacidadActual.toFixed(2));

  if (tienePermiso === false) return null;

  return (
    <ContenedorDeObraGrita mostrarGuiaIncial={opacidadActual < 0.1}>
      <TextoParaPoemaGritado 
        contenido={"TU VOZ\nES LA ÚNICA\nFORMA DE VER"} 
        opacidad={opacidadActual} 
        escala={escalaActual} 
      />
    </ContenedorDeObraGrita>
  );
}