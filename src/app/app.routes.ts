import { Routes } from '@angular/router';

import { AtletaComponentComponent} from './componente/atleta-componente/atleta-componente.component';
import { HomecomponenteComponent } from './componente/homecomponente/homecomponente.component';
import { CadastoCorridaComponent } from './componente/cadasto-corrida/cadasto-corrida.component';
import { AtletaListComponent } from './componente/atleta-list/atleta-list.component';
import { CorridaComponentComponent } from './componente/corrida/corrida.component';
import { InscricaoComponent } from './componente/inscricao/inscricao.component';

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
        path: "corridas",
        component: CorridaComponentComponent
    
    },
    {
        path: "InscricaoComponent",
        component: InscricaoComponent

    }
   


];
