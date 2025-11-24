import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth-service';
import { tap } from 'rxjs';
import { UsuarioRepository } from '../../../../domain/repositories/usuario.repository';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export class LoginPage implements OnInit {
  

  constructor(private authService: UsuarioRepository) {}

  ngOnInit(): void {
  }

  login(usuario: string, contrasena: string) {
    this.authService.loginUsuario(usuario, contrasena).pipe(tap(usuario => {
      console.log(usuario);
      usuario ? alert('usuario y contraseña correctos!') : alert('usuario o contraseña incorrectos');       
    })).subscribe();
  }

}
