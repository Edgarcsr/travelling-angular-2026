export class CategoriesComponent {
  id: string
  name: string
  description: string

  constructor(name: string, description: string, id?: string) {
    this.id = id ?? crypto.randomUUID()
    this.name = name
    this.description = description
  }
}
