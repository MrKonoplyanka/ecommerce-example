import { CommonModule, UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthState } from '../../../../../auth/infrastructure/services/auth-state';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [UpperCasePipe, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  private authState = inject(AuthState);
  private router = inject(Router);
  currentUser = this.authState.currentUser;

  logout() {
    this.authState.logout();
    this.router.navigate(['/login']);
  }
}
