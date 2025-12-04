import { Routes } from '@angular/router';
import { App } from './app';

export const routes: Routes = [
  {
    path: '',
    component: App,
    children: [
      {
        path: '',
        loadComponent: () => import('../product/product').then((m) => m.Product),
      },
      {
        path: 'profile-template',
        loadComponent: () =>
          import('../profile-template/profile-template').then((m) => m.ProfileTemplate),
      },
      {
        path: 'profile-reactive',
        loadComponent: () =>
          import('../profile-reactive/profile-reactive').then((m) => m.ProfileReactive),
      },
      {
        path: 'menu',
        loadComponent: () => import('../menu/menu').then((m) => m.Menu),
      },
      {
        path: 'track-by',
        loadComponent: () => import('../track-by/track-by').then((m) => m.TrackBy),
      },
    ],
  },
];
