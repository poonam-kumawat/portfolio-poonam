import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  template: `
    <div class="max-w-2xl" appReveal>
      <p class="eyebrow">
        <span class="font-mono text-accent-600">{{ number }}</span>
        <span class="h-px w-6 bg-ink/20"></span>{{ eyebrow }}
        <span *ngIf="lens" class="ml-2 rounded-full bg-accent-50 px-2 py-0.5 text-[10px] tracking-[0.12em] text-accent-700">{{ lens }} view</span>
      </p>
      <h2 class="mt-4 text-3xl font-bold text-ink sm:text-4xl">{{ title }}</h2>
      <p *ngIf="intro" class="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">{{ intro }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeaderComponent {
  @Input({ required: true }) number!: string;
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) title!: string;
  @Input() intro?: string;
  // Set on lens-filtered sections so it's clear the switch changed them
  @Input() lens?: string;
}
