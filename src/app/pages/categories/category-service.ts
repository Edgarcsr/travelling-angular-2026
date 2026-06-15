import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { Observable } from 'rxjs'
import { Category } from './category'

@Injectable({ providedIn: 'root' })
export class CategoryService {
  constructor(private client: HttpClient) {}

  saveCategory(category: Category): Observable<Category> {
    return this.client.post<Category>('http://localhost:3000/categories', category)
  }

  getCategories(): Observable<Category[]> {
    return this.client.get<Category[]>('http://localhost:3000/categories')
  }
}
