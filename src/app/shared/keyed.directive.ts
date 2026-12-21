import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

/**
 * Re-renders its template whenever the key changes, e.g. `*appKeyed="profile.current()"`.
 * Used on the role-specific blocks so only they fade in (via .profile-swap) when the lens switches.
 */
@Directive({ selector: '[appKeyed]' })
export class KeyedDirective<T> {
  private key?: T;
  private rendered = false;

  constructor(private template: TemplateRef<unknown>, private container: ViewContainerRef) {}

  @Input() set appKeyed(key: T) {
    if (this.rendered && key === this.key) {
      return;
    }
    this.key = key;
    this.rendered = true;
    this.container.clear();
    this.container.createEmbeddedView(this.template);
  }
}
