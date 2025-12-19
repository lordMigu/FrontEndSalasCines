import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/guards/auth.guard';

const routes: Routes = [
  // 1. Ruta por defecto: redirigir al login (el GuestGuard redirigirá al dashboard si ya está autenticado)
  { path: '', redirectTo: '/auth/login', pathMatch: 'full' },

  // 2. Módulo de Autenticación (Login)
  { 
    path: 'auth', 
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) 
  },

  // 3. Módulo Dashboard (Protegido con Guard)
  { 
    path: 'dashboard', 
    loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard] 
  },

  // 4. Módulo de Mantenimiento (Películas, Salas, Asignaciones) - Protegido
  { 
    path: 'mantenimiento', 
    loadChildren: () => import('./maintenance/maintenance.module').then(m => m.MaintenanceModule),
    canActivate: [AuthGuard] 
  },
  
  // 5. Comodín para rutas no encontradas
  { path: '**', redirectTo: '/auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }