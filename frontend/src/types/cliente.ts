export interface TipoCliente {
  idTipoCliente: number;
  descripcion: string;
}

export interface TipoContacto {
  idTipoContacto: number;
  descripcion: string;
}

export interface Contacto {
  idContacto: number;
  tipoContactoId: number;
  tipoContacto?: TipoContacto;
  descripcion: string;
}

export interface Cliente {
  idCliente: number;
  nombreRazonSocial: string;
  documentoIdentificacion: string;
  fechaNacimiento?: string;
  idTipoCliente: number;
  tipoCliente?: TipoCliente;
  contactos?: Contacto[];
  estaActivo: boolean;
  fechaCreacion?: string;
}

export interface CreateContactoDto {
  tipoContactoId: number;
  descripcion: string;
}

export interface CreateClienteDto {
  nombreRazonSocial: string;
  documentoIdentificacion: string;
  fechaNacimiento?: string;
  tipo: 'Cliente' | 'Prospecto';
  estaActivo?: boolean;
  contactos?: CreateContactoDto[];
}

export interface ClienteStats {
  totalActivos: number;
  totalInactivos: number;
  totalProspectos: number;
}
