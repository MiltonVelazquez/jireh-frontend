import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu-profile',
  imports: [RouterModule],
  templateUrl: './menu-profile.html',
  styleUrl: './menu-profile.css',
})
export class MenuProfile {
  currentUrl: string = '';

  constructor(private router: Router) {
    // Escuchamos cuando cambia la ruta
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.url; // guardamos la ruta actual
      }
    });
  }

  isActive(url: string): boolean {
    return this.currentUrl === url;
  }
}
