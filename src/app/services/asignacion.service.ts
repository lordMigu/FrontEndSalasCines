import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Asignacion } from '../shared/interfaces/interfaces';

@Injectable({
  providedIn: 'root'
})
export class AsignacionService {
  private apiUrl = 'http://localhost:8080/peliculas/asignar';

  constructor(private http: HttpClient) {}

  asignar(asignacion: Asignacion): Observable<any> {
    return this.http.post<any>(this.apiUrl, asignacion);
  }
}