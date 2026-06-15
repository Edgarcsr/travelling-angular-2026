import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: 'page',
    loadChildren: () =>
      import('./template/template-routing-module').then((m) => m.TemplateRoutingModule),
  },
]
