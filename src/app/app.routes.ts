import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'gestionpublicaciones',
    pathMatch: 'full',
  },
  {
    path: 'gestionpublicaciones',
    loadComponent: () => import('./paginas/gestionpublicaciones/gestionpublicaciones.page').then(m => m.GestionpublicacionesPage)
  },
  {
    path: 'ingresopublicacion',
    loadComponent: () => import('./paginas/ingresopublicacion/ingresopublicacion.page').then(m => m.IngresopublicacionPage)
  },
];
