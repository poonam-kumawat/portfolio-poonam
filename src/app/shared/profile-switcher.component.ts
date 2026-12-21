import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, QueryList, ViewChildren } from '@angular/core';
import { CareerPath } from '../data/models';
import { PROFILES } from '../data/profiles.data';

/**
 * Segmented [ Software Engineer | Product Management ] switch.
 * Follows the WAI-ARIA radio group pattern: one tab stop, arrow keys move and select.
 */
@Component({
  selector: 'app-profile-switcher',
  template: `
    <div role="radiogroup" aria-label="Portfolio profile"
      class="relative grid grid-cols-2 rounded-full border border-line bg-paper-deep p-0.5">
      <span aria-hidden="true"
        class="absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-full bg-white shadow-card transition-transform duration-300 ease-out"
        [style.transform]="value === 'product' ? 'translateX(100%)' : 'none'"></span>
      <button #option *ngFor="let option of options" type="button" role="radio"
        class="relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold transition-colors"
        [ngClass]="option.key === value ? 'text-ink' : 'text-ink-muted hover:text-ink'"
        [attr.aria-checked]="option.key === value" [attr.tabindex]="option.key === value ? 0 : -1"
        (click)="select(option.key)" (keydown)="onKeydown($event)">
        <span class="h-1.5 w-1.5 rounded-full transition-opacity"
          [ngClass]="[option.key === 'engineering' ? 'bg-eng-500' : 'bg-pm-500', option.key === value ? 'opacity-100' : 'opacity-40']"></span>
        {{ option.label }}
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSwitcherComponent {
  @Input({ required: true }) value!: CareerPath;
  @Output() valueChange = new EventEmitter<CareerPath>();
  @ViewChildren('option') buttons!: QueryList<ElementRef<HTMLButtonElement>>;

  readonly options = (Object.keys(PROFILES) as CareerPath[]).map(key => ({ key, label: PROFILES[key].switchLabel }));

  select(profile: CareerPath): void {
    if (profile !== this.value) {
      this.valueChange.emit(profile);
    }
  }

  onKeydown(event: KeyboardEvent): void {
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
    if (!keys.includes(event.key)) {
      return;
    }
    event.preventDefault();
    const index = this.options.findIndex(option => option.key === this.value);
    const last = this.options.length - 1;
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index === 0 ? last : index - 1)
      : (index === last ? 0 : index + 1);
    this.select(this.options[next].key);
    this.buttons.get(next)?.nativeElement.focus();
  }
}
