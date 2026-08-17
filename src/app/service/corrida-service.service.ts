import { Injectable } from '@angular/core';
import { Corrida } from '../models/Corrida';

@Injectable({
  providedIn: 'root'
})
export class CorridaServiceService {

  // LISTA DE CORRIDAS
  corridas: Corrida[] = [];


  // FUNÇÃO PARA ADICIONAR CORRIDA
  adicionarCorrida(corrida: Corrida) {

    this.corridas.push(corrida);

    console.log('Corrida cadastrada:', corrida);

  }


  // FUNÇÃO PARA LISTAR CORRIDAS
  listarCorrida() {

    this.corridas.forEach((corrida) => {

      console.log('Descrição:', corrida.descricao);

      console.log('Data:', corrida.data);

      console.log('5km:', corrida.distancia5);

      console.log('10km:', corrida.distancia10);

      console.log('25km:', corrida.distancia25);

      console.log('-------------------------');

    });

  }

}