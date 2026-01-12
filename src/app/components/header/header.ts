import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule } from '@angular/router';
import { Login } from '../login/login';

@Component({
  selector: 'app-header',
  imports: [RouterModule, MatMenuModule, MatButtonModule, MatDialogModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private dialog: MatDialog) {}

  abrirDialogo() {
    this.dialog.open(Login, {
      width: '1200px',
      disableClose: true // opcional: evita cerrar clickeando fuera
    });
  }
}
