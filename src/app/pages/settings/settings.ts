import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuProfile } from '../../components/menu-profile/menu-profile';

@Component({
  selector: 'app-settings',
  imports: [RouterModule, MenuProfile],
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings {

}
