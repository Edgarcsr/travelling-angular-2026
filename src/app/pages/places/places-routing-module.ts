import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { PlacesComponent } from './places-component/places-component'

const routes: Routes = [
  {
    path: '',
    component: PlacesComponent,
    pathMatch: 'full',
  },
]

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PlacesRoutingModule {}
