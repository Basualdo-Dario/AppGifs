import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    //solo carga cuando se ingresa al link
    path: 'dashboard',
    loadComponent: () => import('./gifs/pages/Dashboard-Page.Component/Dashboard-Page.Component'),

    //son las rutas hijas
    children: [
      {
        path: 'trending',
        loadComponent: () => import('./gifs/pages/trending-page.component/trending-page.component'),
      },
      {
        path: 'search',
        loadComponent: () => import('./gifs/pages/search-page.component/search-page.component'),
      },
      {
        //asi mandamos argumentos dinamicos
        path: 'history/:query',
        loadComponent: () => import('./gifs/pages/history-page.comonent/history-page.comonent'),
      },
      {
        path:'**',
        redirectTo:'trending',
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
