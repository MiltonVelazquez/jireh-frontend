import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuProfile } from '../../components/menu-profile/menu-profile';
import { CdkAccordionModule } from '@angular/cdk/accordion';

@Component({
  selector: 'app-profile',
  imports: [RouterModule, MenuProfile, CdkAccordionModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  items = ['Venta 1', 'Venta 2', 'Venta 3', 'Venta 4', 'Venta 5'];
  expandedIndex = 0;
}
