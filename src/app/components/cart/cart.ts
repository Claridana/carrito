import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',  // ajusta si tus archivos son .component.html / .component.css
  styleUrl: './cart.css',
})
export class CartComponent {
  @Input() items: string[] = [];
}

