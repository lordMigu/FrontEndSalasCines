import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SalaCine } from '../shared/interfaces/interfaces';

@Injectable({
  providedIn: 'root'
})
export class SalaService {

  // Asegúrate de que este puerto coincida con tu backend Spring Boot
  private apiUrl = 'http://localhost:8080/salas';

  constructor(private http: HttpClient) { }

  // 1. Obtener todas las salas (Usado en ngOnInit y cargarSalas)
  getAll(): Observable<SalaCine[]> {
    return this.http.get<SalaCine[]>(this.apiUrl);
  }

  // 2. Crear una nueva sala (Usado en guardar - modo creación)
  create(sala: SalaCine): Observable<SalaCine> {
    return this.http.post<SalaCine>(this.apiUrl, sala);
  }

  // 3. Actualizar una sala existente (Usado en guardar - modo edición)
  // Nota: Recibe el ID y el objeto Sala por separado
  update(id: number, sala: SalaCine): Observable<SalaCine> {
    return this.http.put<SalaCine>(`${this.apiUrl}/${id}`, sala);
  }

  // 4. Eliminar una sala (Usado en eliminar)
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}