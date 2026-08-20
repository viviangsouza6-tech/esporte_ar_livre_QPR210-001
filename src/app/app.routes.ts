import { Routes } from '@angular/router';

import { AtletaComponentComponent} from './componente/atleta-componente/atleta-componente.component';
import { HomecomponenteComponent } from './componente/homecomponente/homecomponente.component';
import { CadastoCorridaComponent } from './componente/cadasto-corrida/cadasto-corrida.component';
import { AtletaListComponent } from './componente/atleta-list/atleta-list.component';
import { Component } from '@angular/core';
import { CorridalistComponent } from './componente/corrida-list/corrida-list.component';
export const routes: Routes = [

    {
        path:"",
        redirectTo:"/home",
        pathMatch:"full"
    },

    {
        path:"home",
        component:HomecomponenteComponent
    },
    
    {
        path:"cadastroAtleta",
        component:AtletaComponentComponent
    },

    {
        path:"cadastroCorrida",
        component: CadastoCorridaComponent

    },
    
    {
        path:"listAtleta",
        component: AtletaListComponent,
    },
    {
        path: "CorridalistComponent",
        component:CorridalistComponent
    
    }
   


];
