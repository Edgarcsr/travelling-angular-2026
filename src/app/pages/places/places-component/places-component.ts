import { Component } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { PlacesService } from '../places-service'

@Component({
  selector: 'app-places-component',
  imports: [ReactiveFormsModule],
  templateUrl: './places-component.html',
})
export class PlacesComponent {
  createPlaceForm: FormGroup

  constructor(private placesService: PlacesService) {
    this.createPlaceForm = new FormGroup({
      name: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      image: new FormControl('', Validators.required),
    })
  }

  onSubmit() {
    this.createPlaceForm.markAllAsTouched()

    if (this.createPlaceForm.invalid) {
      return
    }
    this.placesService.savePlace(this.createPlaceForm.value).subscribe({
      next: () => {
        this.createPlaceForm.reset()
      },
      error: (error) => {
        console.error('Error saving place:', error)
      },
    })
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.createPlaceForm.get(fieldName)
    return !!(field && field.invalid && (field.dirty || field.touched))
  }
}
