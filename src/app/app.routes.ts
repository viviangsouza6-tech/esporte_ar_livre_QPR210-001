import { Routes } from '@angular/router';

import { AtletaComponenteComponent } from './componente/atleta-componente/atleta-componente.component';
import { HomecomponenteComponent } from './componente/homecomponente/homecomponente.component';
import { CadastoCorridaComponent } from './componente/cadasto-corrida/cadasto-corrida.component';
import { AtletaListComponent } from './componente/atleta-list/atleta-list.component';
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
        component:AtletaComponenteComponent 
    },

    {
        path:"cadastroCorrida",
        component: CadastoCorridaComponent

    },
    
    {
        path:"listAtleta",
        component: AtletaListComponent,
    }

];
