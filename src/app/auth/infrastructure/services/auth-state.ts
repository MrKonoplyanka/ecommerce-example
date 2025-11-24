import { Injectable, signal } from '@angular/core';
import { Usuario } from '../../domain/models/usuario';

@Injectable({ providedIn: 'root' })
export class AuthState {

  private _currentUser = signal<Usuario | null>(null);

  currentUser = this._currentUser.asReadonly();

  get isAuthenticated(): boolean {
    return this._currentUser() !== null;
  }

  setUser(user: Usuario): void {
    this._currentUser.set(user);
  }

  logout(): void {
    this._currentUser.set(null);
  }
}
