import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/site.data';
import { ProfileService } from '../shared/profile.service';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="border-t border-line">
      <div class="container-page flex flex-col gap-3 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ me.name }}</p>
        <a [routerLink]="['/', profile.current()]" fragment="home" class="inline-flex items-center gap-1.5 hover:text-ink">
          Back to top <app-icon name="arrow-up-right" class="h-3.5 w-3.5 -rotate-45" />
        </a>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooterComponent {
  readonly me = PROFILE;
  readonly year = new Date().getFullYear();

  constructor(readonly profile: ProfileService) {}
}
