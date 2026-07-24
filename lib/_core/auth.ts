// lib/_core/auth.ts
import { api } from './api';

export const auth = {
  login: async (correo: string, password: string) => {
    return api.post('auth/login/', { correo, password });
  },
  logout: async () => {
    return api.post('auth/logout/');
  },
  register: async (data: any) => {
    return api.post('register/', data);
  },
  me: async () => {
    return api.get('me/');
  },
};