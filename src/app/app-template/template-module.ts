import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'

import { CategoriesModule } from '../pages/categories/categories-module'
import { TemplateRoutingModule } from './template-routing-module'

@NgModule({
  declarations: [],
  imports: [CommonModule, TemplateRoutingModule, CategoriesModule],
})
export class TemplateModule {}
