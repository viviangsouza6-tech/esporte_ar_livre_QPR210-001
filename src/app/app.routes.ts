import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AtletaComponenteComponent } from './componente/atleta-componente/atleta-componente.component';
import { HomecomponenteComponent } from './componente/homecomponente/homecomponente.component';
export const routes: Routes = [

    {
        path:"",
        redirectTo:"/home",
        pathMatch:"full",
    },

    {
        path:"home",
        component:HomecomponenteComponent
    },
    
    {
            path:"cadastroAtleta",
           component:AtletaComponenteComponent 
    }
        
];
