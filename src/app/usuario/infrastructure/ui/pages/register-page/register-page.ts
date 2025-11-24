import { Component } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { catchError, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-register-page',
  imports: [],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {

  constructor(private authService: AuthService) { }

  registrar(usuario: string, contrasena: string) {
    this.authService.registrarUsuario(usuario, contrasena).pipe(tap(usuario => {
      console.log('usuario', usuario);
      usuario ? alert('usuario registrado correctamente') : alert(usuario);
    }), catchError(err => {
      const mensaje = err.error ? err.error : 'Error desconocido';
      alert(`Error al registrar: ${mensaje}`);
      return throwError(() => err);
    })).subscribe();
  }
}
