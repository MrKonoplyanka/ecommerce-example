import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Usuario } from '../../domain/models/usuario';
import { UsuarioRepository } from '../../domain/repositories/usuario.repository';
import { ApiError } from '../../../core/infrastructure/http/api-error-interceptor';

@Injectable({
  providedIn: 'root',
})
export class AuthService implements UsuarioRepository {

  private readonly BASE_URL = 'http://localhost:8080/';
  private _currentUser = signal<Usuario | null>(null);

  currentUser = this._currentUser.asReadonly();
  constructor(private httpClient: HttpClient) { }

  loginUsuario(usuario: string, contrasena: string): Observable<Usuario> {
    return this.httpClient
      .get<Usuario>(`${this.BASE_URL}login/${usuario}/${contrasena}`)
      .pipe(
        catchError((err: ApiError) => {
          if (err.status === 401 || err.status === 403) {
            return throwError(() => new Error(err.message || 'Credenciales incorrectas'));
          }
          return throwError(
            () => new Error(err.message || 'No se pudo iniciar sesión')
          );
        })
      );
  }
  registrarUsuario(usuario: string, contrasena: string): Observable<Usuario> {
    const body = { usuario, contrasena };
    return this.httpClient.post<Usuario>(
      `${this.BASE_URL}registro`,
      body,
      { headers: { 'Content-Type': 'application/json' } }
    ).pipe(
      catchError((err: ApiError) => {
        if (err.status === 401 || err.status === 403) {
          return throwError(() => new Error(err.message || 'Datos incorrectos para registrar el usuario'));
        }
        return throwError(
          () => new Error(err.message || 'No se pudo iniciar sesión')
        );
      })
    );
  }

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
