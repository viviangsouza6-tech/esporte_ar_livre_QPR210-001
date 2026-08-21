import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class InscricaoService {


  // COLOQUE AQUI A URL DO SEU MOCKAPI
  private url = 'https://SEU-PROJETO.mockapi.io';


  constructor(
    private http: HttpClient
  ) {}


  // Busca os atletas
  listarAtletas(): Observable<any[]> {

    return this.http.get<any[]>(
      `${this.url}/atletas`
    );

  }


  // Busca as corridas
  listarCorridas(): Observable<any[]> {

    return this.http.get<any[]>(
      `${this.url}/corridas`
    );

  }


  // Cadastra uma inscrição
  cadastrarInscricao(
    inscricao: any
  ): Observable<any> {

    return this.http.post(
      `${this.url}/inscricoes`,
      inscricao
    );

  }

}