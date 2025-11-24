import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {


 router = inject(Router);

  navigateToListProducts() {
    alert('list products');
  }
  navigateToMyOrders() {
    alert('list orders');
  }
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
