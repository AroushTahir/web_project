import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products-component',
  imports: [CommonModule, RouterModule, RouterOutlet],
  templateUrl: './products-component.html',
  styleUrl: './products-component.css',
})
export class ProductsComponent {

}
