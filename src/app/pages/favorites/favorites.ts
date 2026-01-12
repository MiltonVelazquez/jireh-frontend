import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuProfile } from '../../components/menu-profile/menu-profile';

@Component({
  selector: 'app-favorites',
  imports: [RouterModule, MenuProfile],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css'
})
export class Favorites {

}
