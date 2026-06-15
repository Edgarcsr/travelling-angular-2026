import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="bg-white border-t border-gray-100">
      <div
        class="max-w-[1760px] mx-auto px-4 md:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <a routerLink="/" class="flex items-center gap-2" aria-label="Travel App Home">
          <svg
            viewBox="0 0 1000 1000"
            class="h-6 w-6"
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
export class Footer {
  protected readonly year = new Date().getFullYear()
}
