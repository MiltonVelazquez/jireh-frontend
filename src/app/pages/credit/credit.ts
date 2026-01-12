import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Resume } from '../../components/resume/resume';

@Component({
  selector: 'app-credit',
  imports: [RouterModule, Resume],
  templateUrl: './credit.html',
  styleUrl: './credit.css',
})
export class Credit {}
