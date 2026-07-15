import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // Para navegar después de guardar

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {
  // Lista de mascotas disponibles
  listaMascotas = [
    { id: 1, nombre: 'Perro Labrador' },
    { id: 2, nombre: 'Gato Persa' },
    { id: 3, nombre: 'Perro Callejero' },
    { id: 4, nombre: 'Gato Común' },
    { id: 5, nombre: 'Conejo Enano' },
    { id: 6, nombre: 'Perro Chihuahua' }
  ];

  solicitud = {
    nombre: '',
    mascota: '',
    edad: null as number | null,
    email: ''
  };

  constructor(private router: Router) {}

  ngOnInit(): void{
    if (localStorage.getItem('sesionActiva') !== 'SI') {
      this.router.navigate(['/']);
    }
  }

  guardarSolicitud() {
    // Guardar en localStorage
    const solicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
    solicitudes.push(this.solicitud);
    localStorage.setItem('solicitudes', JSON.stringify(solicitudes));

    // Mensaje y redirección
    alert('✅ Solicitud guardada correctamente');
    this.solicitud = { nombre: '', mascota: '', edad: null, email: '' };

    // Ir a la lista de solicitudes
    this.router.navigate(['/lista']);
  }
}