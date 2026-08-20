import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Corrida } from '../../models/Corrida';
import { CorridaServiceService } from '../../service/corrida-service.service';

@Component({
  selector: 'app-corridalist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './corrida-list.component.html',
  styleUrl: './corrida-list.component.css'
})
export class CorridalistComponent {

  corridas: Corrida[] = [];

  constructor(private corridaService: CorridaServiceService) {

    this.listar();

  }

  listar() {

    this.corridas = this.corridaService.corridas;

  }

}