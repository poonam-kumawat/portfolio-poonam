import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Project } from '../data/models';

/** A featured project laid out editorially: screenshot on one side, details on the other. */
@Component({
  selector: 'app-project-card',
  template: `
    <article class="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
      <a [href]="project.liveUrl || project.githubUrl" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"
        class="group block overflow-hidden rounded-2xl border border-line bg-paper-deep shadow-card transition duration-300 hover:shadow-lift"
        [class.lg:order-2]="reverse">
        <div class="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2">
          <span class="h-2 w-2 rounded-full bg-ink/15"></span>
          <span class="h-2 w-2 rounded-full bg-ink/15"></span>
          <span class="h-2 w-2 rounded-full bg-ink/15"></span>
          <span *ngIf="project.liveUrl" class="ml-2 truncate font-mono text-[10px] text-ink-muted">{{ host(project.liveUrl) }}</span>
        </div>
        <img *ngIf="project.image" [src]="project.image" [alt]="project.name + ' screenshot'" loading="lazy" decoding="async"
          class="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
      </a>

      <div>
        <p class="flex flex-wrap items-center gap-2 font-mono text-xs text-accent-700">
          <span *ngIf="project.latest" class="rounded-full bg-accent-50 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider">Latest</span>
          {{ project.tagline }}
        </p>
        <h3 class="mt-2 text-2xl font-bold text-ink sm:text-3xl">{{ project.name }}</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-ink-soft">{{ project.description }}</p>
        <dl *ngIf="project.stack" class="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <div *ngFor="let item of project.stack" class="bg-white px-3 py-2.5">
            <dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">{{ item.layer }}</dt>
            <dd class="mt-0.5 text-sm font-semibold text-ink">{{ item.tech }}</dd>
          </div>
        </dl>
        <div class="mt-6 flex flex-wrap gap-5">
          <a *ngIf="project.liveUrl" [href]="project.liveUrl" target="_blank" rel="noopener"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 hover:text-accent-500">
            Live demo <app-icon name="arrow-up-right" class="h-3.5 w-3.5" />
          </a>
          <a *ngIf="project.githubUrl" [href]="project.githubUrl" target="_blank" rel="noopener"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink">
            <img src="assets/github.svg" alt="" class="h-4 w-4" />
            {{ project.githubIsProfile ? 'GitHub profile' : 'Source code' }}
          </a>
        </div>
      </div>
    </article>
  `,
  styles: [':host { display: block; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;
  @Input() reverse = false;

  host(url: string): string {
    return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  }
}
