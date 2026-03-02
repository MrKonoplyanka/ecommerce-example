import { Injectable, signal } from '@angular/core';
import { Usuario } from '../../domain/models/usuario';

@Injectable({ providedIn: 'root' })
export class AuthState {

  private _currentUser = signal<Usuario | null>(null);
  private readonly USER_STORAGE_KEY = 'current_user';
  currentUser = this._currentUser.asReadonly();

  constructor() {
    this.loadUserFromStorage();
  }

  get isAuthenticated(): boolean {
    return this._currentUser() !== null;
  }

  setUser(user: Usuario): void {
    this._currentUser.set(user);
    sessionStorage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
  }

  logout(): void {
    this._currentUser.set(null);
    sessionStorage.removeItem(this.USER_STORAGE_KEY);
  }

  private loadUserFromStorage(): void {
    const userJson = sessionStorage.getItem(this.USER_STORAGE_KEY);
    if (userJson) {
      try {
        const user: Usuario = JSON.parse(userJson);
        this._currentUser.set(user);
      } catch (e) {
        console.error("Error parsing user from sessionStorage", e);
        sessionStorage.removeItem(this.USER_STORAGE_KEY);
      }
    }
  }
}
