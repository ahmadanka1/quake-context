import { Component, inject} from '@angular/core';
import { JsonPipe } from '@angular/common';
import { Quake } from './quake';

@Component({
  selector: 'app-root',
  imports: [JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  quake = inject(Quake);
}
