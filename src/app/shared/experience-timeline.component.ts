import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CareerPath, ExperienceEntry } from '../data/models';

/** The single experience timeline, seen through the active lens. */
@Component({
  selector: 'app-experience-timeline',
  template: `
    <ol class="divide-y divide-line border-y border-line">
      <li *ngFor="let entry of visible" class="grid gap-4 py-8 sm:grid-cols-[12rem_1fr] sm:gap-10 sm:py-10">
        <p class="font-heading text-lg font-bold text-ink">{{ entry.organization }}</p>
        <ol class="relative space-y-8 border-l border-line pl-6">
          <li *ngFor="let role of entry.roles" class="relative">
            <span class="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-paper"></span>
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h3 class="font-semibold text-ink">{{ role.title }}</h3>
              <span class="font-mono text-xs text-ink-muted">{{ role.period }}</span>
            </div>
            <ul *ngIf="role.points[lens] as points" class="mt-3 space-y-2.5">
              <li *ngFor="let point of points" class="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
                <span class="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-ink/40"></span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </li>
        </ol>
      </li>
    </ol>
  `,
  styles: [':host { display: block; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceTimelineComponent {
  @Input({ required: true }) entries: ExperienceEntry[] = [];
  @Input({ required: true }) lens!: CareerPath;

  get visible(): ExperienceEntry[] {
    return this.entries.filter(entry => entry.lenses.includes(this.lens));
  }
}
