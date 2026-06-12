import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header
      class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200"
    >
      <div
        class="max-w-[1760px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between"
      >
        <a routerLink="/" class="flex items-center gap-2 shrink-0" aria-label="Travel App Home">
          <svg viewBox="0 0 1000 1000" class="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <span class="text-xl font-bold text-rose-500 hidden sm:block tracking-tight">
            travel
          </span>
        </a>

        <div
          class="hidden md:flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          role="button"
          tabindex="0"
          aria-label="Open search"
        >
          <span class="px-6 py-3 text-sm font-medium text-gray-900">Anywhere</span>
          <span class="h-6 w-px bg-gray-300" aria-hidden="true"></span>
          <span class="px-6 py-3 text-sm font-medium text-gray-900">Any week</span>
          <span class="h-6 w-px bg-gray-300" aria-hidden="true"></span>
          <span class="px-6 py-3 text-sm text-gray-500">Add guests</span>
          <div
            class="bg-rose-500 hover:bg-rose-600 transition-colors rounded-full p-2.5 mr-1.5"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              class="h-4 w-4"
            >
              <path
                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"
              />
            </svg>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button
            class="hidden md:flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            Become a Host
          </button>
          <button
            class="p-2.5 text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Language"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="h-5 w-5"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
              />
            </svg>
          </button>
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
            <div
              class="bg-gray-700 rounded-full p-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                class="h-4 w-4"
              >
                <path
                  d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                />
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
export class Header {}
