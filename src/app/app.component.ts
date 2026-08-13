import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenucomponenteComponent } from './componente/menucomponente/menucomponente.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'EspoteArLivre';
}
