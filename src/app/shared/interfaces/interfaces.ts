export interface Pelicula {
  idPelicula?: number;
  nombre: string;
  duracion: number;
  activo: boolean;
}

export interface SalaCine {
  idSala?: number;  // <--- El signo ? es importante para el modo creación
  nombre: string;
  estado: string;   // "ABIERTO" | "CERRADO"
  activo: boolean;
}

export interface Asignacion {
  idSala: number;
  idPelicula: number;
  fechaInicio: string;
  fechaFin: string;
}