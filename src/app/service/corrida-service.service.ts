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
  listarCorrida(): Corrida[] {

    return this.corridas;
  }

}