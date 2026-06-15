export class Place {
  id: string
  name: string
  description: string
  image: string

  constructor(name: string, description: string, image: string, id?: string) {
    this.id = id ?? crypto.randomUUID()
    this.name = name
    this.description = description
    this.image = image
  }
}
