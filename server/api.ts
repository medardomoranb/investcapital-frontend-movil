// server/api.ts
import { API_URL } from '../constants';

// ✅ Headers base con el encabezado para saltar la advertencia de ngrok
const defaultHeaders = {
  'Content-Type': 'application/json',
  'ngrok-skip-browser-warning': 'true',  // ✅ Salta la advertencia
};

// Función genérica para hacer peticiones
const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });
  return response.json();
};

// ============================================
// ACTIVOS
// ============================================

export const activosAPI = {
  listar: async () => {
    return fetchAPI('activos/');
  },
  detalle: async (id: number) => {
    return fetchAPI(`activos/${id}/`);
  },
};

// ============================================
// PORTAFOLIOS
// ============================================

export const portafoliosAPI = {
  listar: async (clienteId: number) => {
    return fetchAPI(`portafolios/?cliente_id=${clienteId}`);
  },
  detalle: async (id: number) => {
    return fetchAPI(`portafolios/${id}/`);
  },
};

// ============================================
// TRANSACCIONES
// ============================================

export const transaccionesAPI = {
  comprar: async (portafolioId: number, activoId: number, clienteId: number, cantidad: number) => {
    return fetchAPI('transacciones/comprar/', {
      method: 'POST',
      body: JSON.stringify({
        portafolio_id: portafolioId,
        activo_id: activoId,
        cliente_id: clienteId,
        cantidad,
      }),
    });
  },
  vender: async (portafolioId: number, activoId: number, clienteId: number, cantidad: number) => {
    return fetchAPI('transacciones/vender/', {
      method: 'POST',
      body: JSON.stringify({
        portafolio_id: portafolioId,
        activo_id: activoId,
        cliente_id: clienteId,
        cantidad,
      }),
    });
  },
  historial: async (portafolioId: number) => {
    return fetchAPI(`transacciones/historial/${portafolioId}/`);
  },
};

// ============================================
// REPORTES
// ============================================

export const reportesAPI = {
  listar: async () => {
    return fetchAPI('reportes/');
  },
  detalle: async (id: number) => {
    return fetchAPI(`reportes/${id}/`);
  },
};

// ============================================
// CLIENTES (para administración)
// ============================================

export const clientesAPI = {
  listar: async () => {
    return fetchAPI('clientes/');
  },
  detalle: async (id: number) => {
    return fetchAPI(`clientes/${id}/`);
  },
  cambiarEstado: async (id: number, estado: string) => {
    return fetchAPI(`clientes/${id}/estado/`, {
      method: 'PUT',
      body: JSON.stringify({ estado }),
    });
  },
};

// ============================================
// ESTADÍSTICAS (Admin)
// ============================================

export const adminAPI = {
  estadisticas: async () => {
    return fetchAPI('admin/estadisticas/');
  },
};