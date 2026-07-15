import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';       // Para *ngIf
import { FormsModule } from '@angular/forms';         // Para ngForm y ngModel

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],               // <-- Agregamos esto
  templateUrl: './login.component.html'
})
export class LoginComponent {
  usuario = '';
  clave = '';
  error = false;

  constructor(private router: Router) {}

  iniciarSesion() {
    if (this.usuario === 'adoptante' && this.clave === '1234') {
      this.error = false;
      localStorage.setItem('sesionActivada','SI');
      this.router.navigate(['/formulario']);
    } else {
      this.error = true;
    }
  }
}