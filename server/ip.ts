// server/ip.ts
import { Platform } from 'react-native';
import * as Network from 'expo-network';

// Obtener la IP local del dispositivo
export const getLocalIP = async (): Promise<string> => {
  try {
    const ip = await Network.getIpAddressAsync();
    return ip;
  } catch (error) {
    console.error('Error obteniendo IP:', error);
    return '192.168.1.100'; // Fallback
  }
};

// Detectar si estamos en la misma red
export const isSameNetwork = async (serverIP: string): Promise<boolean> => {
  try {
    const localIP = await getLocalIP();
    // Comparar los primeros 3 octetos (ej: 192.168.1)
    const localPrefix = localIP.split('.').slice(0, 3).join('.');
    const serverPrefix = serverIP.split('.').slice(0, 3).join('.');
    return localPrefix === serverPrefix;
  } catch {
    return false;
  }
};