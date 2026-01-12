import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Resume } from '../../components/resume/resume';

@Component({
  selector: 'app-method',
  imports: [RouterModule, Resume],
  templateUrl: './method.html',
  styleUrl: './method.css',
})
export class Method {}
