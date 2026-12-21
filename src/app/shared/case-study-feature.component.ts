import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CaseStudy } from '../data/models';

/** A case study in the same editorial row layout as a featured engineering project. */
@Component({
  selector: 'app-case-study-feature',
  template: `
    <article class="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <a [routerLink]="['/product/case-studies', study.slug]" tabindex="-1" aria-hidden="true"
        class="group relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-accent-50 via-white to-paper-deep p-6 shadow-card transition duration-300 hover:shadow-lift sm:p-8"
        [class.lg:order-2]="reverse">
        <div class="flex items-start justify-between">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-accent-600 shadow-card">
            <app-icon [name]="study.icon" class="h-7 w-7" />
          </span>
          <span class="font-serif text-6xl italic leading-none text-accent-500/25 sm:text-7xl">{{ index + 1 | number: '2.0-0' }}</span>
        </div>
        <div>
          <p class="font-serif text-2xl font-medium leading-snug text-ink sm:text-3xl">{{ study.title }}</p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li *ngFor="let area of study.focusAreas" class="rounded-full border border-accent-100 bg-white/80 px-3 py-1 text-xs font-medium text-ink-soft">{{ area }}</li>
          </ul>
        </div>
      </a>

      <div>
        <p class="flex flex-wrap items-center gap-2 font-mono text-xs text-accent-700">
          <span *ngIf="study.status === 'coming-soon'" class="inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider">
            <app-icon name="clock" class="h-3 w-3" /> Coming Soon
          </span>
          Case study {{ index + 1 | number: '2.0-0' }}
        </p>
        <h3 class="mt-2 text-2xl font-bold text-ink sm:text-3xl">{{ study.title }}</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-ink-soft">{{ study.summary }}</p>
        <dl class="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <div *ngFor="let area of study.focusAreas; let i = index" class="bg-white px-3 py-2.5">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Focus {{ i + 1 }}</dt>
            <dd class="mt-0.5 text-sm font-semibold leading-snug text-ink">{{ area }}</dd>
          </div>
        </dl>
        <a [routerLink]="['/product/case-studies', study.slug]"
          class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:text-accent-500">
          {{ study.status === 'published' ? 'Read case study' : 'Preview outline' }} <app-icon name="arrow-right" class="h-4 w-4" />
        </a>
      </div>
    </article>
  `,
  styles: [':host { display: block; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyFeatureComponent {
  @Input({ required: true }) study!: CaseStudy;
  @Input() index = 0;
  @Input() reverse = false;
}
