import { Component, OnInit } from '@angular/core';
import { AsignacionService } from '../../services/asignacion.service';
import { PeliculaService } from '../../services/pelicula.service';
import { SalaService } from '../../services/sala.service';
import { Asignacion, Pelicula, SalaCine } from '../../shared/interfaces/interfaces';

@Component({
  selector: 'app-asignaciones',
  templateUrl: './asignaciones.component.html',
  styleUrls: ['./asignaciones.component.css']
})
export class AsignacionesComponent implements OnInit {
  peliculas: Pelicula[] = [];
  salas: SalaCine[] = [];
  
  asignacion: Asignacion = {
    idSala: 0,
    idPelicula: 0,
    fechaInicio: '',
    fechaFin: ''
  };

  constructor(
    private asignacionService: AsignacionService,
    private peliculaService: PeliculaService,
    private salaService: SalaService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.peliculaService.getAll().subscribe({
      next: (data) => this.peliculas = data,
      error: (err) => console.error('Error:', err)
    });

    this.salaService.getAll().subscribe({
      next: (data) => this.salas = data,
      error: (err) => console.error('Error:', err)
    });
  }

  asignar(): void {
    if (!this.asignacion.idSala || !this.asignacion.idPelicula || 
        !this.asignacion.fechaInicio || !this.asignacion.fechaFin) {
      alert('Por favor complete todos los campos');
      return;
    }

    if (this.asignacion.fechaInicio > this.asignacion.fechaFin) {
      alert('La fecha de inicio debe ser menor a la fecha fin');
      return;
    }

    this.asignacionService.asignar(this.asignacion).subscribe({
      next: () => {
        alert('Asignación realizada con éxito');
        this.limpiarFormulario();
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error al realizar la asignación');
      }
    });
  }

  limpiarFormulario(): void {
    this.asignacion = {
      idSala: 0,
      idPelicula: 0,
      fechaInicio: '',
      fechaFin: ''
    };
  }
}