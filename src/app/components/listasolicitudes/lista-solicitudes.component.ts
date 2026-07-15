// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-lista-solicitudes',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './lista-solicitudes.component.html' // 👈 Ruta CORRECTA
// })
// export class ListaSolicitudesComponent implements OnInit {
//   listaSolicitudes: any[] = [];

//   ngOnInit(): void {
//     this.listaSolicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
//   }
// }



import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // ✅ Agregamos Router

@Component({
  selector: 'app-lista-solicitudes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-solicitudes.component.html' // ✅ Ruta correcta
})
export class ListaSolicitudesComponent implements OnInit {
  listaSolicitudes: any[] = [];

  constructor(private router: Router) {} // ✅ Inyectamos el enrutador

  ngOnInit(): void {
    // ✅ Protección: bloquea si no hay sesión
    if (localStorage.getItem('sesionActiva') !== 'SI') {
      this.router.navigate(['/']);
      return;
    }

    // Carga las solicitudes como tenías antes
    this.listaSolicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  }
}