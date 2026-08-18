import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtletaServiceService } from '../../service/atleta-service.service';
import { Atleta } from '../../models/Atleta';

@Component({
  selector: 'app-atleta-componente',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './atleta-componente.component.html',
  styleUrl: './atleta-componente.component.css'
})
export class AtletaComponenteComponent {
  //DECLARANDO ATRIBUTOS
  nome =''
  cpf = 0
  sexo = ''
  cep = 0
  rualogradouro =''
  bairro =''
  cidade = ''
  uf =''
//DECLARACAO DO CONSTRUCTOR
constructor(private atletaService:AtletaServiceService){}
//DECLARAÇÃO DE FUNÇÕES
exibirDados(){
  console.log(
    this.nome,this.cpf,this.sexo,this.cep,this.rualogradouro, this.bairro, this.cidade, this.uf)
   this.LimparDados()
}

LimparDados(){
  this.nome =''
  this.cpf = 0
  this.sexo = ''
  this. cep = 0
  this.rualogradouro =''
  this.bairro =''
  this. cidade = ''
  this. uf =''
}

salvar(){
  const atleta = new Atleta()
  atleta.nome = this.nome
  atleta.cpf = this.cpf
  atleta.sexo = this.sexo
  atleta.cep = this.cep
  atleta.rualogradouro = this.rualogradouro
  atleta.bairro = this.bairro
  atleta.cidade = this.cidade
  atleta.uf  = this.uf
  
  this.atletaService.adicionarAtleta(atleta)
  .subscribe({
    next: (resposta)=>{
      console.log( resposta)
    },
    error:(msgErro)=>{
      console.log( msgErro)
    }
  })
  
  this.LimparDados()   

  this.atletaService.listarAtletas()
  
}


}
