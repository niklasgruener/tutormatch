import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'tutormatch-theme';
  private activeTheme: Theme;

  constructor(@Inject(DOCUMENT) private document: Document) {
    this.activeTheme = this.getInitialTheme();
    this.applyTheme(this.activeTheme);
  }

  get currentTheme(): Theme {
    return this.activeTheme;
  }

  get isDarkMode(): boolean {
    return this.activeTheme === 'dark';
  }

  toggleTheme(): void {
    this.setTheme(this.isDarkMode ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.activeTheme = theme;
    localStorage.setItem(this.storageKey, theme);
    this.applyTheme(theme);
  }

  private getInitialTheme(): Theme {
    const storedTheme = localStorage.getItem(this.storageKey);

    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private applyTheme(theme: Theme): void {
    this.document.documentElement.setAttribute('data-bs-theme', theme);
    this.document.documentElement.style.colorScheme = theme;
  }
}
