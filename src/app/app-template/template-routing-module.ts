import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { Layout } from './layout/layout'

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
    {
      path: 'gallery',
      loadChildren: () =>
        import('../pages/gallery/gallery-module').then((m) => m.GalleryModule),
    },
    {
      path: 'categories',
      loadChildren: () =>
        import('../pages/categories/categories-module').then((m) => m.CategoriesModule),
    },
    {
      path: 'places',
      loadChildren: () => import('../pages/places/places-module').then((m) => m.PlacesModule),
    },
    ],
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TemplateRoutingModule {}
