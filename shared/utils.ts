// shared/utils.ts

// Formatear moneda
export const formatearMoneda = (valor: number): string => {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(valor || 0);
};

// Formatear porcentaje
export const formatearPorcentaje = (valor: number): string => {
  return new Intl.NumberFormat('es-EC', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format((valor || 0) / 100);
};

// Guardar sesión
export const guardarSesion = (usuario: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('session', JSON.stringify(usuario));
    localStorage.setItem('sessionTime', String(Date.now()));
  }
};

// Obtener sesión
export const obtenerSesion = () => {
  if (typeof window !== 'undefined') {
    const session = localStorage.getItem('session');
    if (session) {
      try {
        return JSON.parse(session);
      } catch (e) {
        return null;
      }
    }
  }
  return null;
};

// Cerrar sesión
export const cerrarSesion = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('session');
    localStorage.removeItem('sessionTime');
  }
};