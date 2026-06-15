export class Place {
  id: string
  name: string
  description: string
  image: string
  categoryId: string

  constructor(name: string, description: string, image: string, categoryId: string, id?: string) {
    this.id = id ?? crypto.randomUUID()
    this.name = name
    this.description = description
    this.image = image
    this.categoryId = categoryId
  }
}
