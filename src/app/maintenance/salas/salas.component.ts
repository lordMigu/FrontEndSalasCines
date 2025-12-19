import { Component, OnInit } from '@angular/core';
import { SalaService } from '../../services/sala.service';
import { SalaCine } from '../../shared/interfaces/interfaces';

@Component({
  selector: 'app-salas',
  templateUrl: './salas.component.html',
  styleUrls: ['./salas.component.css']
})
export class SalasComponent implements OnInit {
  salas: SalaCine[] = [];
  salaSeleccionada: SalaCine = { nombre: '', estado: 'ABIERTO', activo: true };
  modoEdicion: boolean = false;
  mostrarModal: boolean = false;

  constructor(private salaService: SalaService) {}

  ngOnInit(): void {
    this.cargarSalas();
  }

  cargarSalas(): void {
    this.salaService.getAll().subscribe({
      next: (data) => this.salas = data,
      error: (err) => console.error('Error:', err)
    });
  }

  abrirModal(sala?: SalaCine): void {
    if (sala) {
      this.salaSeleccionada = { ...sala };
      this.modoEdicion = true;
    } else {
      this.salaSeleccionada = { nombre: '', estado: 'ABIERTO', activo: true };
      this.modoEdicion = false;
    }
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
  }

  guardar(): void {
    if (!this.salaSeleccionada.nombre) {
      alert('Por favor ingrese el nombre de la sala');
      return;
    }

    if (this.modoEdicion && this.salaSeleccionada.idSala) {
      this.salaService.update(this.salaSeleccionada.idSala, this.salaSeleccionada).subscribe({
        next: () => {
          this.cargarSalas();
          this.cerrarModal();
        },
        error: (err) => console.error('Error:', err)
      });
    } else {
      this.salaService.create(this.salaSeleccionada).subscribe({
        next: () => {
          this.cargarSalas();
          this.cerrarModal();
        },
        error: (err) => console.error('Error:', err)
      });
    }
  }

  eliminar(id: number): void {
    if (confirm('¿Está seguro de eliminar esta sala?')) {
      this.salaService.delete(id).subscribe({
        next: () => this.cargarSalas(),
        error: (err) => console.error('Error:', err)
      });
    }
  }
}