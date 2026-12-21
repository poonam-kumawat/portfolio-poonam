import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Component, DestroyRef, Inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, Scroll } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor(router: Router, scroller: ViewportScroller, destroyRef: DestroyRef, @Inject(DOCUMENT) document: Document) {
    // Keep section anchors clear of the fixed header (taller on phones, where it holds the switcher)
    scroller.setOffset(() => [0, (document.getElementById('site-header')?.offsetHeight ?? 64) + 16]);

    // Router scrolling, except that a profile switch is a change of lens, not of page
    router.events
      .pipe(filter((event): event is Scroll => event instanceof Scroll), takeUntilDestroyed(destroyRef))
      .subscribe(event => {
        if (router.lastSuccessfulNavigation?.extras.state?.['keepScroll']) {
          return;
        }
        if (event.position) {
          scroller.scrollToPosition(event.position);
        } else if (event.anchor) {
          scroller.scrollToAnchor(event.anchor);
        } else {
          scroller.scrollToPosition([0, 0]);
        }
      });
  }
}
