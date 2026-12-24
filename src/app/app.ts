import { Component, inject} from '@angular/core';
import { Comparison } from './comparison/comparison';

@Component({
  selector: 'app-root',
  imports: [Comparison],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  

}
