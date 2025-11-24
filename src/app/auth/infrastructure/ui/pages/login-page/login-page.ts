import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { catchError, EMPTY, tap } from 'rxjs';
import { UsuarioRepository } from '../../../../domain/repositories/usuario.repository';
import { Router } from '@angular/router';
import { AuthState } from '../../../services/auth-state';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage {

  private fb = inject(NonNullableFormBuilder);
  private authService = inject(UsuarioRepository);
  private router = inject(Router);
  private authStateService = inject(AuthState);

  errorMessage: string | null = null;

  loginForm = this.fb.group({
    usuario: ['', [Validators.required]],
    contrasena: ['', [Validators.required]],
  });

  onSubmit(): void {
    const { usuario, contrasena } = this.loginForm.getRawValue();
    if (!usuario || !contrasena) {
      console.log('error');
      return;
    }
    this.errorMessage = null;

    this.authService
      .loginUsuario(usuario, contrasena)
      .pipe(
        tap(user => {
          this.authStateService.setUser(user);
          this.router.navigate(['/home']);
        }),
        catchError((err: Error) => {
          this.errorMessage = err.message;
          return EMPTY;
        })
      )
      .subscribe();
  }
}
