import { Component, OnInit } from '@angular/core';
import { PeliculaService } from '../../services/pelicula.service';
import { Pelicula } from '../../shared/interfaces/interfaces';

@Component({
  selector: 'app-peliculas',
  templateUrl: './peliculas.component.html',
  styleUrls: ['./peliculas.component.css']
})
export class PeliculasComponent implements OnInit {
  peliculas: Pelicula[] = [];
  peliculaSeleccionada: Pelicula = { nombre: '', duracion: 0, activo: true };
  modoEdicion: boolean = false;
  mostrarModal: boolean = false;

  constructor(private peliculaService: PeliculaService) {}

  ngOnInit(): void {
    this.cargarPeliculas();
  }

  cargarPeliculas(): void {
    this.peliculaService.getAll().subscribe({
      next: (data) => this.peliculas = data,
      error: (err) => console.error('Error:', err)
    });
  }

  abrirModal(pelicula?: Pelicula): void {
    if (pelicula) {
      this.peliculaSeleccionada = { ...pelicula };
      this.modoEdicion = true;
    } else {
      this.peliculaSeleccionada = { nombre: '', duracion: 0, activo: true };
      this.modoEdicion = false;
    }
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
  }

  guardar(): void {
    if (!this.peliculaSeleccionada.nombre || this.peliculaSeleccionada.duracion <= 0) {
      alert('Por favor complete todos los campos correctamente');
      return;
    }

    if (this.modoEdicion && this.peliculaSeleccionada.idPelicula) {
      this.peliculaService.update(this.peliculaSeleccionada.idPelicula, this.peliculaSeleccionada).subscribe({
        next: () => {
          this.cargarPeliculas();
          this.cerrarModal();
        },
        error: (err) => console.error('Error:', err)
      });
    } else {
      this.peliculaService.create(this.peliculaSeleccionada).subscribe({
        next: () => {
          this.cargarPeliculas();
          this.cerrarModal();
        },
        error: (err) => console.error('Error:', err)
      });
    }
  }

  eliminar(id: number): void {
    if (confirm('¿Está seguro de eliminar esta película?')) {
      this.peliculaService.delete(id).subscribe({
        next: () => this.cargarPeliculas(),
        error: (err) => console.error('Error:', err)
      });
    }
  }
}