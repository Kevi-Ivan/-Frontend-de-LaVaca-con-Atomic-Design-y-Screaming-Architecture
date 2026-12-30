import { Injectable, inject } from '@angular/core';
import { AuthService } from '../../auth/services/auth.service';
import { PerfilUpdateDto } from '../models/perfil.model';

@Injectable({ providedIn: 'root' })
export class PerfilService {
  private readonly auth = inject(AuthService);

  readonly usuario = this.auth.currentUser;

  actualizarPerfil(dto: PerfilUpdateDto): void {
    this.auth.updateCurrentUser(dto);
  }
}
