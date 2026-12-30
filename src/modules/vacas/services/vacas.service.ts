import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from '../../../core/config/environment';
import { INITIAL_VACAS } from '../../../core/data/mock-data';
import { ApiClientService } from '../../../core/services/api-client.service';
import { VacaCardView } from '../../../design-system/organisms/vaca-card/vaca-card.component';
import { CreateVacaDto, Vaca } from '../models/vaca.model';

const STORAGE_KEY = 'lavaca_vacas';

@Injectable({ providedIn: 'root' })
export class VacasService {
  private readonly api = inject(ApiClientService);
  private readonly vacasSignal = signal<Vaca[]>(this.loadVacas());

  readonly vacas = this.vacasSignal.asReadonly();

  readonly totalRecaudado = computed(() =>
    this.vacasSignal().reduce((acc, vaca) => acc + vaca.recaudado, 0)
  );

  readonly metaTotal = computed(() =>
    this.vacasSignal().reduce((acc, vaca) => acc + vaca.meta, 0)
  );

  readonly vacasActivasCount = computed(
    () => this.vacasSignal().filter((v) => v.recaudado < v.meta).length
  );

  readonly vacasCompletadasCount = computed(
    () => this.vacasSignal().filter((v) => v.recaudado >= v.meta).length
  );

  getById(id: string): Vaca | undefined {
    return this.vacasSignal().find((v) => v.id === id);
  }

  toCardView(vaca: Vaca): VacaCardView {
    return {
      id: vaca.id,
      nombre: vaca.nombre,
      descripcion: vaca.descripcion,
      categoria: vaca.categoria,
      meta: vaca.meta,
      recaudado: vaca.recaudado,
      fechaLimite: vaca.fechaLimite,
      integrantes: vaca.integrantes.map((m) => m.nombre),
    };
  }

  crearVaca(dto: CreateVacaDto, creador: string): Vaca {
    const extraMembers = dto.integrantesTexto
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name.length > 0 && name.toLowerCase() !== creador.toLowerCase())
      .map((nombre) => ({ nombre, pagado: false }));

    const nuevaVaca: Vaca = {
      id: `vaca-${Date.now()}`,
      nombre: dto.nombre.trim(),
      descripcion: dto.descripcion.trim(),
      categoria: dto.categoria,
      meta: dto.meta,
      recaudado: 0,
      fechaLimite: dto.fechaLimite,
      creador,
      integrantes: [{ nombre: creador, pagado: false }, ...extraMembers],
    };

    if (!environment.useMockData) {
      this.api.post<Vaca>('/vacas', nuevaVaca).subscribe();
    }

    this.saveVacas([nuevaVaca, ...this.vacasSignal()]);
    return nuevaVaca;
  }

  registrarAporte(vacaId: string, monto: number, participante: string): void {
    const updated = this.vacasSignal().map((vaca) => {
      if (vaca.id !== vacaId) return vaca;

      const exists = vaca.integrantes.some(
        (m) => m.nombre.toLowerCase() === participante.toLowerCase()
      );

      const integrantes = exists
        ? vaca.integrantes.map((m) =>
            m.nombre.toLowerCase() === participante.toLowerCase() ? { ...m, pagado: true } : m
          )
        : [...vaca.integrantes, { nombre: participante, pagado: true }];

      return {
        ...vaca,
        recaudado: vaca.recaudado + monto,
        integrantes,
      };
    });

    this.saveVacas(updated);
  }

  private saveVacas(vacas: Vaca[]): void {
    this.vacasSignal.set(vacas);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vacas));
  }

  private loadVacas(): Vaca[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Vaca[]) : INITIAL_VACAS;
    } catch {
      return INITIAL_VACAS;
    }
  }
}
