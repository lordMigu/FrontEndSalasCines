export interface SalaCine {
  idSala?: number;
  nombre: string;
  estado: 'ABIERTO' | 'CERRADO';
  activo: boolean;
}