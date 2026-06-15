import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { CategoryService } from '../../categories/category-service'
import { Place } from '../place'
import { PlacesService } from '../places-service'

@Component({
  selector: 'app-places-component',
  imports: [ReactiveFormsModule],
  templateUrl: './places-component.html',
})
export class PlacesComponent {
  private placesService = inject(PlacesService)
  private categoriesService = inject(CategoryService)

  categories = toSignal(this.categoriesService.getCategories(), { initialValue: [] })

  createPlaceForm = new FormGroup({
    name: new FormControl('', Validators.required),
    description: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
    categoryId: new FormControl('', Validators.required),
  })

  onSubmit() {
    this.createPlaceForm.markAllAsTouched()

    if (this.createPlaceForm.invalid) {
      return
    }
    const { name, description, image, categoryId } = this.createPlaceForm.value
    const place = new Place(name!, description!, image!, categoryId!)
    this.placesService.savePlace(place).subscribe({
      next: () => this.createPlaceForm.reset(),
    })
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.createPlaceForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }
}
