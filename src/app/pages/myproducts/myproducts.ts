import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuProfile } from '../../components/menu-profile/menu-profile';

@Component({
  selector: 'app-myproducts',
  imports: [RouterModule, MenuProfile],
  templateUrl: './myproducts.html',
  styleUrl: './myproducts.css'
})
export class Myproducts {

}
