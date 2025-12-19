import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {
  
  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = localStorage.getItem('token');
    
    // Si ya está autenticado, redirigir al dashboard
    if (token) {
      this.router.navigate(['/dashboard']);
      return false;
    }
    
    // Si no está autenticado, permitir acceso al login
    return true;
  }
}

