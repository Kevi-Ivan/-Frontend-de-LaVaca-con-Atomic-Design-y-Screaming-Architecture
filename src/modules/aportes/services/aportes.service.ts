import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from '../../../core/config/environment';
import { INITIAL_APORTES } from '../../../core/data/mock-data';
import { ApiClientService } from '../../../core/services/api-client.service';
import { AuthService } from '../../auth/services/auth.service';
import { VacasService } from '../../vacas/services/vacas.service';
import { Aporte, CreateAporteDto } from '../models/aporte.model';

const STORAGE_KEY = 'lavaca_aportes';

@Injectable({ providedIn: 'root' })
export class AportesService {
  private readonly api = inject(ApiClientService);
  private readonly auth = inject(AuthService);
  private readonly vacasService = inject(VacasService);
  private readonly aportesSignal = signal<Aporte[]>(this.loadAportes());

  readonly aportes = this.aportesSignal.asReadonly();

  readonly totalAportado = computed(() =>
    this.aportesSignal().reduce((sum, item) => sum + item.monto, 0)
  );

  readonly confirmadosCount = computed(
    () => this.aportesSignal().filter((a) => a.estado === 'Confirmado').length
  );

  getByVacaId(vacaId: string): Aporte[] {
    return this.aportesSignal().filter((a) => a.vacaId === vacaId);
  }

  getByParticipante(nombre: string): Aporte[] {
    return this.aportesSignal().filter(
      (a) => a.participante.toLowerCase() === nombre.toLowerCase()
    );
  }

  crearAporte(dto: CreateAporteDto): Aporte | null {
    const vaca = this.vacasService.getById(dto.vacaId);
    if (!vaca) return null;

    const participante = this.auth.userName();
    const nuevo: Aporte = {
      id: `ap-${Date.now()}`,
      vacaId: vaca.id,
      vacaNombre: vaca.nombre,
      participante,
      monto: dto.monto,
      metodoPago: dto.metodoPago,
      fecha: new Date().toISOString().slice(0, 10),
      estado: 'Confirmado',
      nota: dto.nota || undefined,
    };

    if (!environment.useMockData) {
      this.api.post<Aporte>('/aportes', nuevo).subscribe();
    }

    this.vacasService.registrarAporte(vaca.id, dto.monto, participante);
    this.saveAportes([nuevo, ...this.aportesSignal()]);
    return nuevo;
  }

  private saveAportes(items: Aporte[]): void {
    this.aportesSignal.set(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private loadAportes(): Aporte[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Aporte[]) : INITIAL_APORTES;
    } catch {
      return INITIAL_APORTES;
    }
  }
}
