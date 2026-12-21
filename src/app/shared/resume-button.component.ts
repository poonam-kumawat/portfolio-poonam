import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CareerPath, Resume } from '../data/models';
import { RESUMES } from '../data/site.data';

@Component({
  selector: 'app-resume-button',
  template: `
    <a [href]="resume.file" [attr.download]="resume.downloadName" [ngClass]="classes"
      [attr.aria-label]="'Download ' + resume.label + ' (PDF)'">
      <app-icon name="download" class="h-4 w-4" />
      <span class="whitespace-nowrap">{{ resume.label }}</span>
    </a>
  `,
  styles: [':host { display: contents; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResumeButtonComponent {
  @Input({ required: true }) path!: CareerPath;
  @Input() variant: 'solid' | 'outline' | 'compact' = 'solid';

  get resume(): Resume {
    return RESUMES[this.path];
  }

  get classes(): string {
    const solid = this.path === 'engineering' ? 'btn-eng' : 'btn-pm';
    if (this.variant === 'solid') {
      return solid;
    }
    const tone = this.path === 'engineering'
      ? 'text-eng-700 hover:border-eng-500/50 hover:bg-eng-50'
      : 'text-pm-700 hover:border-pm-500/50 hover:bg-pm-50';
    const size = this.variant === 'compact' ? 'px-3.5 py-2 text-xs' : '';
    return `btn border border-line bg-white ${tone} ${size}`;
  }
}
