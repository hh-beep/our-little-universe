import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Our Little Universe',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'playlist',
    title: 'Playlist — Our Little Universe',
    loadComponent: () => import('./features/playlist/playlist').then((m) => m.Playlist),
  },
  {
    path: 'memories',
    title: 'Memories — Our Little Universe',
    loadComponent: () => import('./features/memories/memories').then((m) => m.Memories),
  },
  {
    path: 'about-us',
    title: 'About Us — Our Little Universe',
    loadComponent: () => import('./features/about-us/about-us').then((m) => m.AboutUs),
  },
  {
    path: 'design-system',
    title: 'Design System — Our Little Universe',
    loadComponent: () => import('./features/design-system/design-system').then((m) => m.DesignSystem),
  },
  {
    path: '**',
    title: 'Página não encontrada — Our Little Universe',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
