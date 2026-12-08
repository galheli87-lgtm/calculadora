import { Component } from '@angular/core';
import { CalculadoraService, Operador } from '../calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  pantalla = '0';
  private operando: number | null = null;
  private operador: Operador | null = null;
  private iniciarNuevoNumero = false;

  constructor(private readonly calculadora: CalculadoraService) {}

  agregarDigito(digito: string): void {
    if (this.iniciarNuevoNumero || this.pantalla.startsWith('Error')) {
      this.pantalla = digito;
      this.iniciarNuevoNumero = false;
      return;
    }

    this.pantalla = this.pantalla === '0' ? digito : this.pantalla + digito;
  }

  agregarDecimal(): void {
    if (this.iniciarNuevoNumero || this.pantalla.startsWith('Error')) {
      this.pantalla = '0.';
      this.iniciarNuevoNumero = false;
      return;
    }

    if (!this.pantalla.includes('.')) {
      this.pantalla += '.';
    }
  }

  seleccionarOperador(operador: Operador): void {
    const valorActual = Number(this.pantalla);

    if (this.operador && this.operando !== null && !this.iniciarNuevoNumero) {
      try {
        this.operando = this.calculadora.calcular(this.operando, valorActual, this.operador);
        this.pantalla = String(this.operando);
      } catch (error) {
        if (error instanceof RangeError) {
          this.mostrarErrorDivisionPorCero();
          return;
        }
        throw error;
      }
    } else {
      this.operando = valorActual;
    }

    this.operador = operador;
    this.iniciarNuevoNumero = true;
  }

  obtenerResultado(): void {
    if (this.operador === null || this.operando === null) {
      return;
    }

    try {
      const resultado = this.calculadora.calcular(
        this.operando,
        Number(this.pantalla),
        this.operador,
      );
      this.pantalla = String(resultado);
      this.operando = null;
      this.operador = null;
      this.iniciarNuevoNumero = true;
    } catch (error) {
      if (error instanceof RangeError) {
        this.mostrarErrorDivisionPorCero();
        return;
      }
      throw error;
    }
  }

  borrar(): void {
    this.pantalla = '0';
    this.operando = null;
    this.operador = null;
    this.iniciarNuevoNumero = false;
  }

  private mostrarErrorDivisionPorCero(): void {
    this.pantalla = 'Error: división por cero';
    this.operando = null;
    this.operador = null;
    this.iniciarNuevoNumero = true;
  }
}
