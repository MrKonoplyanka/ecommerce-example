import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, EMPTY, tap, throwError } from 'rxjs';
import { UsuarioRepository } from '../../../../domain/repositories/usuario.repository';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-page',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export class RegisterPage {

  private fb = inject(NonNullableFormBuilder);
  private authService = inject(UsuarioRepository);


  errorMessage: string | null = null;

  registerForm = this.fb.group({
    usuario: ['', [Validators.required]],
    contrasena: ['', [Validators.required]],
  });

  constructor() { }

  onSubmit(): void {
    const { usuario, contrasena } = this.registerForm.getRawValue();
    if (!usuario || !contrasena) {
      console.log('error');
      return;
    }
    this.errorMessage = null;

    this.authService
      .registrarUsuario(usuario, contrasena)
      .pipe(
        tap(user => { alert('Usuario registrado correctamente!' + user.usuario) }),
        catchError((err: Error) => {
          this.errorMessage = err.message;
          return EMPTY;
        })
      )
      .subscribe();
  }
}
