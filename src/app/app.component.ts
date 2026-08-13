import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenucomponenteComponent } from './componente/menucomponente/menucomponente.component';
import { AtletaComponenteComponent } from './componente/atleta-componente/atleta-componente.component';
import { HomecomponenteComponent } from './componente/homecomponente/homecomponente.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MenucomponenteComponent, AtletaComponenteComponent,HomecomponenteComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'EspoteArLivre';
}
