import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-solicitudes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-solicitudes.component.html' // 👈 Ruta CORRECTA
})
export class ListaSolicitudesComponent implements OnInit {
  listaSolicitudes: any[] = [];

  ngOnInit(): void {
    this.listaSolicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
  }
}