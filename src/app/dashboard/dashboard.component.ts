import { Component, OnInit } from '@angular/core';
import { PeliculaService } from '../services/pelicula.service';
import { SalaService } from '../services/sala.service';
import { SalaCine } from '../shared/interfaces/interfaces';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalSalas: number = 0;
  salasDisponibles: number = 0;
  totalPeliculas: number = 0;
  loading: boolean = true;

  constructor(
    private peliculaService: PeliculaService,
    private salaService: SalaService
  ) {}

  ngOnInit(): void {
    this.cargarIndicadores();
  }

  cargarIndicadores(): void {
    this.loading = true;

    this.salaService.getAll().subscribe({
      next: (salas: SalaCine[]) => {
        this.totalSalas = salas.length;
        this.salasDisponibles = salas.filter(s => s.estado === 'ABIERTO').length;
      },
      error: (err) => console.error('Error al cargar salas:', err)
    });

    

    this.peliculaService.getAll().subscribe({
      next: (peliculas) => {
        this.totalPeliculas = peliculas.length;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al cargar películas:', err);
        this.loading = false;
      }
    });
  }
}