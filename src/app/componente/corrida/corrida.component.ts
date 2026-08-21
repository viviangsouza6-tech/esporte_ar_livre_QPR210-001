import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CorridaServiceService } from '../../service/corrida-service.service';
import { Corrida } from '../../models/Corrida';
import { InscricaoComponent } from '../inscricao/inscricao.component';

@Component({
  selector: 'app-corrida-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './corrida.component.html',
  styleUrl: './corrida.component.css'
})
export class CorridaComponentComponent implements OnInit {

  corridas: Corrida[] = [];

  constructor(
    private corridaService: CorridaServiceService
  ) {}

  ngOnInit(): void {

    this.corridas = this.corridaService.listarCorrida();

  }

}