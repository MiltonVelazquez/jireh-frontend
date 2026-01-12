import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Resume } from '../../components/resume/resume';

@Component({
  selector: 'app-receipt',
  imports: [RouterModule, Resume],
  templateUrl: './receipt.html',
  styleUrl: './receipt.css'
})
export class Receipt {

}
