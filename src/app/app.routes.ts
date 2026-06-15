import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: 'app',
    loadChildren: () =>
      import('./template/template-routing-module').then((m) => m.TemplateRoutingModule),
  },
]
