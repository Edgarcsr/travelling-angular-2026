import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { CategoryService } from '../category-service'

@Component({
  selector: 'app-categories-component',
  imports: [ReactiveFormsModule],
  templateUrl: './categories-component.html',
})
export class CategoriesComponent {
  createCategoryForm: FormGroup

  constructor(private categoryService: CategoryService) {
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
    this.categoryService.saveCategory(this.createCategoryForm.value).subscribe({
      next: () => {
        this.createCategoryForm.reset()
      },
      error: (error) => {
        console.error('Error saving category:', error)
      },
    })
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.createCategoryForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }
}
