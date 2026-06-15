import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'

import { GalleryRoutingModule } from './gallery-routing-module'
import { GalleryComponent } from './gallery-component/gallery-component'

@NgModule({
  declarations: [],
  imports: [CommonModule, GalleryRoutingModule, GalleryComponent],
})
export class GalleryModule {}
