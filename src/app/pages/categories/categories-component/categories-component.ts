import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'

@Component({
  selector: 'app-categories-component',
  imports: [ReactiveFormsModule],
  templateUrl: './categories-component.html',
})
export class CategoriesComponent {
  createCategoryForm: FormGroup

  constructor() {
    this.createCategoryForm = new FormGroup({
      name: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
    })
  }

  onSubmit() {
    this.createCategoryForm.markAllAsTouched()

    if (this.createCategoryForm.invalid) {
      return
    }
    console.log(this.createCategoryForm.value)
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.createCategoryForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }
}
