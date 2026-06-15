import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { Categorie } from './categorie'

@Injectable({ providedIn: 'root' })
export class CategorieService {
  constructor(private client: HttpClient) {}
  saveCategorie(categorie: Categorie): Observable<Categorie> {
    return this.client.post<Categorie>('http://localhost:3000/categories', categorie)
  }
  getCategories(): Observable<Categorie[]> {
    return this.client.get<Categorie[]>('http://localhost:3000/categories')
  }
}
