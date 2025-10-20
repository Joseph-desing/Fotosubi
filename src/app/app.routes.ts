import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'fotoubi',
    loadComponent: () =>
      import('./fotoubi/fotoubi.page').then((m) => m.FotoubiPage),  // <-- nombre exacto
  },
  {
    path: '',
    redirectTo: 'fotoubi',
    pathMatch: 'full',
  },
];
