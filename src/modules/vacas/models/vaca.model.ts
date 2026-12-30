export interface VacaMember {
  nombre: string;
  pagado: boolean;
}

export interface Vaca {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  meta: number;
  recaudado: number;
  fechaLimite: string;
  creador: string;
  integrantes: VacaMember[];
}

export interface CreateVacaDto {
  nombre: string;
  descripcion: string;
  categoria: string;
  meta: number;
  fechaLimite: string;
  integrantesTexto: string;
}
