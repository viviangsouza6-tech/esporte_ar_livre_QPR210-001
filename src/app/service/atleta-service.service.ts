import { Injectable } from '@angular/core';
import { Atleta } from '../models/Atleta';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {
  //DECLARANDO ARRAY atletas
  private atletas: Atleta [] = []

  //DECLARANDO DAS FUNÇÕES DE MANIPULAÇÃO DO ARRAY
  //ADICIONANDO ELEMENTO
  adicionarAtleta(atleta: Atleta){
    //ARRREMNGUE PARA GERAR ID
    atleta.id = this.atletas.length + 1
    this.atletas.push(atleta)

  }
 //LISTAR ELEMENTOS
 listarAtleta(){
  console.table(this.atletas)

  return this.atletas
  }
     //REMOVER ELEMENTO
     removerElemento(idAtleta: number){
      this.atletas = this.atletas.filter(elem=>elem.id !== idAtleta)
  }
    //REMOVER ELEMENTO2
    removerElemento2(atleta: Atleta){
      let posArray = this.atletas.findIndex(elem=>elem.id !== atleta.id)
      this.atletas.splice(1, posArray)
    }
       //ALTERANDO ELEMENTO DO ARRAY
       alterarElemento(atleta: Atleta){
        let posArray = this.atletas.findIndex(elem=>elem.id !== atleta.id)
        this.atletas[posArray] = atleta
      }

}
