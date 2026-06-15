import { Component } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div class="max-w-[1760px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <a routerLink="/" class="flex items-center gap-2 shrink-0" aria-label="Travel App Home">
          <svg
            viewBox="0 0 1000 1000"
            class="h-7 w-7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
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
          <span class="text-lg font-bold text-rose-500 hidden sm:block tracking-tight">
            travel
          </span>
        </a>

        <nav class="hidden md:flex items-center gap-1" aria-label="Main navigation">
          @for (link of navLinks; track link.label) {
            <a
              [routerLink]="link.path"
              routerLinkActive="text-rose-500 bg-rose-50"
              [routerLinkActiveOptions]="{ exact: link.exact }"
              class="px-4 py-2 text-sm font-medium text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            class="flex items-center gap-2 border border-gray-300 rounded-full p-1.5 pl-3 hover:shadow-md transition-shadow"
            aria-label="User menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="h-4 w-4 text-gray-700"
            >
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
            <div class="bg-gray-700 text-white rounded-full p-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-user-round-icon lucide-user-round"
              >
                <circle cx="12" cy="8" r="5" />
                <path d="M20 21a8 8 0 0 0-16 0" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class Header {
  protected readonly navLinks = [
    { label: 'Gallery', path: '/app/gallery', exact: false },
    { label: 'Categories', path: '/app/categories', exact: false },
    { label: 'Places', path: '/app/places', exact: false },
  ]
}
