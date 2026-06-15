import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { Categorie } from './categorie'

@Injectable()
export class CategorieServiceTs {
  constructor(private client: HttpClient) {}
  saveCategorie(categorie: Categorie): Observable<Categorie> {
    return this.client.post<Categorie>('/api/categories', categorie)
  }
  getCategories(): Observable<Categorie[]> {
    return this.client.get<Categorie[]>('/api/categories')
  }
}
