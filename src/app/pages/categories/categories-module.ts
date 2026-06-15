import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'

import { ReactiveFormsModule } from '@angular/forms'
import { CategoriesComponent } from './categories-component/categories-component'
import { CategoriesRoutingModule } from './categories-routing-module'

@NgModule({
  declarations: [],
  imports: [CommonModule, CategoriesRoutingModule, CategoriesComponent, ReactiveFormsModule],
})
export class CategoriesModule {}
