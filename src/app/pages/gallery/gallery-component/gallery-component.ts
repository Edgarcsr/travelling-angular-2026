import { Component, inject } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { forkJoin, map } from 'rxjs'
import { CategoryService } from '../../categories/category-service'
import { PlacesService } from '../../places/places-service'

@Component({
  selector: 'app-gallery-component',
  template: `
    <section class="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <h1 class="text-3xl font-bold text-gray-900">Gallery</h1>
      <p class="mt-1 text-sm text-gray-500">Discover amazing places around the world</p>

      <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        @for (place of places(); track place.id) {
          <article
            class="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div class="aspect-[21/9] overflow-hidden">
              <img
                [src]="place.image"
                [alt]="place.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div class="p-4">
              <div class="flex items-center justify-between mb-1">
                <h2 class="text-lg font-semibold text-gray-900">{{ place.name }}</h2>
                <span class="text-xs font-medium text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">
                  {{ place.categoryName }}
                </span>
              </div>
              <p class="text-sm text-gray-500 line-clamp-2">{{ place.description }}</p>
            </div>
          </article>
        } @empty {
          <div class="col-span-full text-center py-16">
            <p class="text-gray-400 text-lg">No places yet</p>
            <p class="text-gray-400 text-sm mt-1">Create a place to get started</p>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class GalleryComponent {
  private placesService = inject(PlacesService)
  private categoriesService = inject(CategoryService)

  places = toSignal(
    forkJoin({
      places: this.placesService.getPlaces(),
      categories: this.categoriesService.getCategories(),
    }).pipe(
      map(({ places, categories }) =>
        places.map((place) => ({
          ...place,
          categoryName: categories.find((c) => c.id === place.categoryId)?.name ?? 'Unknown',
        })),
      ),
    ),
    { initialValue: [] },
  )
}
