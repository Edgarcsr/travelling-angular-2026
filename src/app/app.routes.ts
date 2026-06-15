import { Routes } from '@angular/router'

export const routes: Routes = [
  {
    path: 'pages',
    loadChildren: () =>
      import('./template/template-routing-module').then((m) => m.TemplateRoutingModule),
  },
]
