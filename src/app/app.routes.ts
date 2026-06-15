import { Routes } from '@angular/router'
import { Landing } from './landing/landing'

export const routes: Routes = [
  {
    path: '',
    component: Landing,
  },
  {
    path: 'app',
    loadChildren: () =>
      import('./app-template/template-routing-module').then((m) => m.TemplateRoutingModule),
  },
]
