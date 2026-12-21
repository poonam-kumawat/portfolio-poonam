import { ChangeDetectionStrategy, ChangeDetectorRef, Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CareerPath } from '../data/models';
import { PROFILE, SECTIONS } from '../data/site.data';
import { ProfileService } from '../shared/profile.service';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeaderComponent {
  readonly me = PROFILE;
  readonly sections = SECTIONS;
  menuOpen = false;
  scrolled = false;

  constructor(readonly profile: ProfileService, private router: Router, private cdr: ChangeDetectorRef) {}

  @HostListener('window:scroll')
  onScroll(): void {
    const scrolled = window.scrollY > 8;
    if (scrolled !== this.scrolled) {
      this.scrolled = scrolled;
      this.cdr.markForCheck();
    }
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  switchProfile(profile: CareerPath): void {
    this.menuOpen = false;
    // A lens change, not a page change: keep the visitor where they are on the page
    this.router.navigate(['/', profile], { preserveFragment: true, state: { keepScroll: true } });
  }
}
