import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  usuario: string = '';
  password: string = '';
  error: boolean = false;

  constructor(private router: Router) {}

  login(): void {
    // Validación simple de credenciales
    if (this.usuario === 'admin' && this.password === '1234') {
      localStorage.setItem('token', 'authenticated');
      this.error = false;
      this.router.navigate(['/dashboard']);
    } else {
      this.error = true;
    }
  }
}
