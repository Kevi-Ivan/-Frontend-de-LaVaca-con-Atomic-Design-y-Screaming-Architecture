export type AporteEstado = 'Confirmado' | 'Pendiente';

export interface Aporte {
  id: string;
  vacaId: string;
  vacaNombre: string;
  participante: string;
  monto: number;
  metodoPago: string;
  fecha: string;
  estado: AporteEstado;
  nota?: string;
}

export interface CreateAporteDto {
  vacaId: string;
  monto: number;
  metodoPago: string;
  nota?: string;
}
