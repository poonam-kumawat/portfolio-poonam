import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, computed, signal } from '@angular/core';
import { CareerPath } from '../data/models';
import { DEFAULT_PROFILE, PROFILES, isCareerPath } from '../data/profiles.data';

const STORAGE_KEY = 'portfolio-profile';

/** The active profile (Software Engineer / Product Management), shared by every part of the site. */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly state = signal<CareerPath>(DEFAULT_PROFILE);
  readonly current = this.state.asReadonly();
  readonly content = computed(() => PROFILES[this.state()]);

  constructor(@Inject(DOCUMENT) private document: Document, @Inject(PLATFORM_ID) private platformId: object) {}

  /** `remember: false` shows a profile without overwriting the visitor's saved choice. */
  set(profile: CareerPath, { remember = true } = {}): void {
    this.state.set(profile);
    // Drives the accent colour tokens in styles.css
    this.document.documentElement.setAttribute('data-profile', profile);
    if (remember && isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(STORAGE_KEY, profile);
      } catch {
        // Storage can be unavailable (private mode); the URL still carries the profile
      }
    }
  }

  stored(): CareerPath | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return isCareerPath(value) ? value : null;
    } catch {
      return null;
    }
  }
}
