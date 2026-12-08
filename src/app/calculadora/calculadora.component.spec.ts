import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CalculadoraComponent } from './calculadora.component';

describe('CalculadoraComponent', () => {
  let fixture: ComponentFixture<CalculadoraComponent>;
  let root: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalculadoraComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CalculadoraComponent);
    root = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  function presionar(tecla: string): void {
    const boton = Array.from(root.querySelectorAll('button')).find(
      (elemento) => elemento.textContent?.trim() === tecla,
    );
    if (!boton) {
      throw new Error(`No se encontró el botón "${tecla}".`);
    }
    boton.click();
    fixture.detectChanges();
  }

  function pantalla(): string {
    return root.querySelector('output')?.textContent?.trim() ?? '';
  }

  it('calcula suma, resta, multiplicación y división', () => {
    presionar('8');
    presionar('+');
    presionar('2');
    presionar('=');
    expect(pantalla()).toBe('10');

    presionar('C');
    presionar('8');
    presionar('−');
    presionar('2');
    presionar('=');
    expect(pantalla()).toBe('6');

    presionar('C');
    presionar('8');
    presionar('×');
    presionar('2');
    presionar('=');
    expect(pantalla()).toBe('16');

    presionar('C');
    presionar('8');
    presionar('÷');
    presionar('2');
    presionar('=');
    expect(pantalla()).toBe('4');
  });

  it('muestra error al dividir entre cero y C restablece la calculadora', () => {
    presionar('8');
    presionar('÷');
    presionar('0');
    presionar('=');
    expect(pantalla()).toBe('Error: división por cero');

    presionar('C');
    expect(pantalla()).toBe('0');
  });
});
