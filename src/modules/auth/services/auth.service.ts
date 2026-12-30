import { Injectable, computed, inject, signal } from '@angular/core';
import { environment } from '../../../core/config/environment';
import { DEMO_USER } from '../../../core/data/mock-data';
import { ApiClientService } from '../../../core/services/api-client.service';
import { AuthUser, LoginRequest, RegisterRequest } from '../models/auth.model';

const STORAGE_KEY = 'lavaca_session_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClientService);
  private readonly userSignal = signal<AuthUser | null>(this.loadStoredUser());

  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);
  readonly userName = computed(() => this.userSignal()?.nombre ?? 'Invitado');

  login(payload: LoginRequest): { ok: boolean; error?: string } {
    if (!environment.useMockData) {
      this.api.post<AuthUser>('/auth/login', payload).subscribe({
        next: (user) => this.persistUser(user),
      });
      return { ok: true };
    }

    if (!payload.email.trim()) {
      return { ok: false, error: 'Ingresa tu correo electrónico.' };
    }

    if (payload.email.toLowerCase() === DEMO_USER.email.toLowerCase()) {
      this.persistUser(DEMO_USER);
      return { ok: true };
    }

    const displayName = payload.email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

    this.persistUser({
      ...DEMO_USER,
      id: `usr-${Date.now()}`,
      nombre: displayName,
      email: payload.email.toLowerCase(),
      miembroDesde: new Date().toISOString().slice(0, 10),
    });

    return { ok: true };
  }

  register(payload: RegisterRequest): { ok: boolean; error?: string } {
    if (!environment.useMockData) {
      this.api.post<AuthUser>('/auth/register', payload).subscribe({
        next: (user) => this.persistUser(user),
      });
      return { ok: true };
    }

    this.persistUser({
      id: `usr-${Date.now()}`,
      nombre: payload.nombre,
      email: payload.email.toLowerCase(),
      telefono: payload.telefono,
      metodoPreferido: 'Nequi',
      notificacionesEmail: true,
      notificacionesRecordatorio: true,
      miembroDesde: new Date().toISOString().slice(0, 10),
    });

    return { ok: true };
  }

  updateCurrentUser(patch: Partial<AuthUser>): void {
    const current = this.userSignal();
    if (!current) return;
    this.persistUser({ ...current, ...patch });
  }

  logout(): void {
    this.userSignal.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  private persistUser(user: AuthUser): void {
    this.userSignal.set(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }

  private loadStoredUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }
}
