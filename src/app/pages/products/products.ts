import { CdkAccordionModule } from '@angular/cdk/accordion';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [RouterModule, CdkAccordionModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  items = ['PDF', 'Productos Fisicos', 'E-Books'];
  categorias: Record<string, string[]> = {
    PDF: ['Posters', 'Juegos de Mesa', 'Patrones de Crochet'],
    'Productos Fisicos': ['Cake Tooper', 'Cuadernos'],
    'E-Books': ['Fantasia', 'Drama', 'Romance'],
  };
  expandedIndex = 0;
}
