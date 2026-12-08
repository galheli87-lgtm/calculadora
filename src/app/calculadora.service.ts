import { Injectable } from '@angular/core';

export type Operador = '+' | '−' | '×' | '÷';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  calcular(izquierda: number, derecha: number, operador: Operador): number {
    switch (operador) {
      case '+':
        return izquierda + derecha;
      case '−':
        return izquierda - derecha;
      case '×':
        return izquierda * derecha;
      case '÷':
        if (derecha === 0) {
          throw new RangeError('No se puede dividir por cero.');
        }
        return izquierda / derecha;
      default:
        throw new Error(`Operador no compatible: ${operador}`);
    }
  }
}
