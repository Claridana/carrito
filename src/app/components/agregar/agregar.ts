import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agregar.html',   // usa './agregar.component.html' si así se llama en tu carpeta
  styleUrl: './agregar.css',       // igual aquí si es .component.css
})
export class AgregarComponent {
  @Output() agregar = new EventEmitter<string>();
  nombre = '';

  onSubmit() {
    this.agregar.emit(this.nombre);
    this.nombre = ''; // limpiar
  }
}

