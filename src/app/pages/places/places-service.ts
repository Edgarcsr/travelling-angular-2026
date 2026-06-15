import { HttpClient } from '@angular/common/http'
import { Injectable, inject } from '@angular/core'
import { Observable } from 'rxjs'
import { Place } from './place'

@Injectable({ providedIn: 'root' })
export class PlacesService {
  private readonly client = inject(HttpClient)

  savePlace(place: Place): Observable<Place> {
    return this.client.post<Place>('http://localhost:3000/places', place)
  }

  getPlaces(): Observable<Place[]> {
    return this.client.get<Place[]>('http://localhost:3000/places')
  }
}
