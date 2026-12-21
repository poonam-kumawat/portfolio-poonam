import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CaseStudy } from '../data/models';

@Component({
  selector: 'app-case-study-card',
  template: `
    <a [routerLink]="['/product/case-studies', study.slug]"
      class="card card-hover group flex h-full flex-col p-6 sm:p-7">
      <div class="flex items-start justify-between gap-4">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-pm-50 text-pm-600">
          <app-icon [name]="study.icon" class="h-5 w-5" />
        </span>
        <span *ngIf="study.status === 'coming-soon'"
          class="inline-flex items-center gap-1.5 rounded-full border border-pm-100 bg-pm-50 px-2.5 py-1 text-xs font-semibold text-pm-700">
          <app-icon name="clock" class="h-3.5 w-3.5" /> Coming Soon
        </span>
        <span *ngIf="study.status === 'published'"
          class="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-xs font-semibold text-ink-soft">
          <app-icon name="check" class="h-3.5 w-3.5" /> Case study
        </span>
      </div>
      <p class="mt-6 font-serif text-sm italic text-ink-muted">Case study {{ index + 1 | number: '2.0-0' }}</p>
      <h3 class="mt-1 font-serif text-2xl font-medium leading-snug text-ink">{{ study.title }}</h3>
      <p class="mt-3 text-[15px] leading-relaxed text-ink-soft">{{ study.summary }}</p>
      <ul class="mt-5 flex-1 space-y-2">
        <li *ngFor="let area of study.focusAreas" class="flex items-start gap-2.5 text-sm text-ink-soft">
          <span class="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-pm-500"></span>{{ area }}
        </li>
      </ul>
      <span class="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-pm-700">
        {{ study.status === 'published' ? 'Read case study' : 'Preview outline' }}
        <app-icon name="arrow-right" class="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  `,
  styles: [':host { display: block; height: 100%; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyCardComponent {
  @Input({ required: true }) study!: CaseStudy;
  @Input() index = 0;
}
