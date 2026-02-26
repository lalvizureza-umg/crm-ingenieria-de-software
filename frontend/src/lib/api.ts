import axios from 'axios';
import { Cliente, CreateClienteDto, TipoCliente, TipoContacto } from '@/types/cliente';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const clientesApi = {
  getAll: async (): Promise<Cliente[]> => {
    const response = await api.get('/clientes');
    return response.data;
  },

  getTiposCliente: async (): Promise<TipoCliente[]> => {
    const response = await api.get('/clientes/tipos-cliente');
    return response.data;
  },

  getTiposContacto: async (): Promise<TipoContacto[]> => {
    const response = await api.get('/clientes/tipos-contacto');
    return response.data;
  },

  create: async (data: CreateClienteDto): Promise<{ message: string; cliente: Cliente }> => {
    const response = await api.post('/clientes', data);
    return response.data;
  },
};

export default api;
