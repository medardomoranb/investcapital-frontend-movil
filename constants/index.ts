// constants/index.ts
import { getLocalIP } from '../server/ip';

// IP por defecto (se actualizará automáticamente)
let localIP = '172.19.225.33'; // Puedes dejar tu IP actual como fallback

// Función para obtener la IP dinámica (se ejecuta al inicio)
export const getAPIUrl = async (): Promise<string> => {
  try {
    const ip = await getLocalIP();
    // Buscar la IP de tu PC (asumiendo que está en la misma red)
    // La IP de tu PC suele ser la misma que la del celular pero con último octeto diferente
    // Para simplificar, usamos la IP obtenida y reemplazamos el último octeto con un valor fijo
    // o usamos un nombre de host como 'investcapital.local'
    return `http://${ip}:8000/api/`;
  } catch {
    return `http://172.19.225.33:8000/api/`; // Fallback
  }
};

// Para usar en el código, se debe llamar a la función asíncrona
export const API_URL = 'https://opossum-confetti-pointed.ngrok-free.dev/api/'; // Fallback

// Exportar función para actualizar la URL dinámicamente
export const updateAPIUrl = async (): Promise<string> => {
  const url = await getAPIUrl();
  return url;
};