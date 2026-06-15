import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'

import { PlacesRoutingModule } from './places-routing-module'
import { PlacesComponent } from './places-component/places-component'

@NgModule({
  declarations: [],
  imports: [CommonModule, PlacesRoutingModule, PlacesComponent],
})
export class PlacesModule {}
