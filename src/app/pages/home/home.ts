import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Ajusta estas rutas si tus archivos en components se llaman distinto:
import { AgregarComponent } from '../../components/agregar/agregar';
import { CartComponent } from '../../components/cart/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, AgregarComponent, CartComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  productos: string[] = [];
  mostrarCart = false;
  mensaje = '';
  private timeoutId?: any;

  onAgregarProducto(nombre: string) {
    const limpio = nombre.trim();
    if (!limpio) return;
    this.productos.push(limpio);
    this.mensaje = 'Producto agregado';
    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => (this.mensaje = ''), 2000);
  }

  toggleCart() {
    this.mostrarCart = !this.mostrarCart;
  }
}
