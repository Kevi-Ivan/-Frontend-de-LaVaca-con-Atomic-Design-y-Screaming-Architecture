export interface AuthUser {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  metodoPreferido: string;
  notificacionesEmail: boolean;
  notificacionesRecordatorio: boolean;
  miembroDesde: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
}
