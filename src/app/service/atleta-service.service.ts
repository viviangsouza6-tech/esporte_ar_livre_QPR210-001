import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Atleta } from '../models/Atleta';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AtletaServiceService {

  // CONSTRUTOR
  constructor(private http: HttpClient) {}

  // LISTAR TODOS OS ATLETAS
  listarAtletas(): Observable<Atleta[]> {

    const urlApi = 'https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/:endpoint';

    return this.http.get<Atleta[]>(urlApi);
  }

  // BUSCAR UM ATLETA PELO ID
  listarAtleta(idAtleta: number): Observable<Atleta> {

    const urlApi = `https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/:endpoint/${idAtleta}`;

    return this.http.get<Atleta>(urlApi);
  }

  // ADICIONAR ATLETA
  adicionarAtleta(atleta: Atleta): Observable<Atleta> {

    const urlApi = 'https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/:endpoint';

    return this.http.post<Atleta>(urlApi, atleta);
  }

  // REMOVER ATLETA
  removerAtleta(idAtleta: number): Observable<Atleta> {

    const urlApi = `https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/:endpoint/${idAtleta}`;

    return this.http.delete<Atleta>(urlApi);
  }

  // ALTERAR ATLETA
  alterarAtleta(atleta: Atleta): Observable<Atleta> {

    const urlApi = `https://6a835ba6cb486d243403a4b5.mockapi.io/api/v1/:endpoint/${atleta.id}`;

    return this.http.put<Atleta>(urlApi, atleta);
  }
}