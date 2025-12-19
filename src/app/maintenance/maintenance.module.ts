import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { PeliculasComponent } from './peliculas/peliculas.component';
import { SalasComponent } from './salas/salas.component';
import { AsignacionesComponent } from './asignaciones/asignaciones.component';

const routes: Routes = [
  { path: 'peliculas', component: PeliculasComponent },
  { path: 'salas', component: SalasComponent },
  { path: 'asignaciones', component: AsignacionesComponent }
];

@NgModule({
  declarations: [
    PeliculasComponent,
    SalasComponent,
    AsignacionesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes)
  ]
})
export class MaintenanceModule { }