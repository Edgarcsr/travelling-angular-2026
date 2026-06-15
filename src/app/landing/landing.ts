import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  template: `
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div class="max-w-[1760px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <a routerLink="/" class="flex items-center gap-2 shrink-0" aria-label="Travel App Home">
          <svg viewBox="0 0 1000 1000" class="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="500" cy="500" r="500" fill="url(#logo-gradient)" />
            <path d="M350 650 L500 250 L650 650 L500 550 Z" fill="white" />
            <circle cx="500" cy="650" r="60" fill="white" />
            <defs>
              <linearGradient id="logo-gradient" x1="0" y1="0" x2="1000" y2="1000">
                <stop stop-color="#f43f5e" />
                <stop offset="1" stop-color="#e11d48" />
              </linearGradient>
            </defs>
          </svg>
          <span class="text-lg font-bold text-rose-500 hidden sm:block tracking-tight">travel</span>
        </a>
        <a
          routerLink="/app/gallery"
          class="rounded-full bg-rose-500 px-5 py-2 text-sm font-semibold text-white hover:bg-rose-600 transition-colors"
        >
          Access App
        </a>
      </div>
    </header>

    <main>
      <section class="max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-16 text-center">
        <h1 class="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-tight">
          Discover places<br />worth traveling for
        </h1>
        <p class="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Curate and explore amazing destinations around the world. Save your favorite spots, organize them by category, and build your personal travel gallery.
        </p>
        <a
          routerLink="/app/gallery"
          class="mt-10 inline-flex items-center gap-2 rounded-full bg-rose-500 px-8 py-3.5 text-base font-semibold text-white hover:bg-rose-600 transition-colors shadow-sm"
        >
          Explore the gallery
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </section>

      <section class="max-w-5xl mx-auto px-4 md:px-8 pb-24">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
            </div>
            <h3 class="mt-4 text-lg font-semibold text-gray-900">Gallery</h3>
            <p class="mt-2 text-sm text-gray-500">Browse places in a beautiful responsive card grid with images and categories.</p>
          </div>
          <div class="text-center p-6">
            <div class="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="m6 16 6-12 6 12"/><path d="M8 12h8"/></svg>
            </div>
            <h3 class="mt-4 text-lg font-semibold text-gray-900">Categories</h3>
            <p class="mt-2 text-sm text-gray-500">Organize destinations into custom categories like beaches, mountains, and more.</p>
          </div>
          <div class="text-center p-6">
            <div class="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e11d48" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/></svg>
            </div>
            <h3 class="mt-4 text-lg font-semibold text-gray-900">Places</h3>
            <p class="mt-2 text-sm text-gray-500">Add new places with details and images to share your travel discoveries.</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-white border-t border-gray-100">
      <div class="max-w-[1760px] mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a routerLink="/" class="flex items-center gap-2" aria-label="Travel App Home">
          <svg viewBox="0 0 1000 1000" class="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="500" cy="500" r="500" fill="url(#logo-gradient)" />
            <path d="M350 650 L500 250 L650 650 L500 550 Z" fill="white" />
            <circle cx="500" cy="650" r="60" fill="white" />
            <defs>
              <linearGradient id="logo-gradient" x1="0" y1="0" x2="1000" y2="1000">
                <stop stop-color="#f43f5e" />
                <stop offset="1" stop-color="#e11d48" />
              </linearGradient>
            </defs>
          </svg>
          <span class="text-base font-bold text-rose-500 tracking-tight">travel</span>
        </a>
        <p class="text-sm text-gray-400">&copy; {{ year }} travel. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class Landing {
  protected readonly year = new Date().getFullYear()
}
