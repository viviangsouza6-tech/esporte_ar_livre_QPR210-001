import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Corrida } from '../../models/Corrida';
import { CorridaServiceService } from '../../service/corrida-service.service';
@Component({
  selector: 'app-cadasto-corrida',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadasto-corrida.component.html',
  styleUrl: './cadasto-corrida.component.css'
})
export class CadastoCorridaComponent {

  // ATRIBUTOS

  descricao = '';

  data = '';

  distancia5 = false;

  distancia10 = false;

  distancia25 = false;


  // CONSTRUCTOR

  constructor(
    private corridaService: CorridaServiceService
  ) {}


  // FUNÇÃO SALVAR

  salvar() {

    const corrida = new Corrida();

    corrida.descricao = this.descricao;

    corrida.data = this.data;

    corrida.distancia5 = this.distancia5;

    corrida.distancia10 = this.distancia10;

    corrida.distancia25 = this.distancia25;


    this.corridaService.adicionarCorrida(corrida);


    this.limparDados();

  }


  // FUNÇÃO PARA LIMPAR

  limparDados() {

    this.descricao = '';

    this.data = '';

    this.distancia5 = false;

    this.distancia10 = false;

    this.distancia25 = false;

  }

}