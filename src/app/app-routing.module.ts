import { NgModule } from '@angular/core';
import { RouterModule, Routes, UrlMatchResult, UrlSegment } from '@angular/router';
import { CaseStudyComponent } from './pages/case-study/case-study.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';

/**
 * One route for every portfolio URL so the page stays mounted when the profile switches:
 *   /                          remembered profile (Software Engineer by default)
 *   /engineering, /product     a specific profile, shareable and refresh-safe
 *   /about, /contact           older links, scrolled to that section
 * Profile switches pass `state: { keepScroll: true }`; see AppComponent.
 */
export function portfolioMatcher(segments: UrlSegment[]): UrlMatchResult | null {
  if (segments.length === 0) {
    return { consumed: [] };
  }
  if (segments.length === 1) {
    const [segment] = segments;
    if (segment.path === 'engineering' || segment.path === 'product') {
      return { consumed: segments, posParams: { profile: segment } };
    }
    if (segment.path === 'about' || segment.path === 'contact') {
      return { consumed: segments, posParams: { section: segment } };
    }
  }
  return null;
}

const routes: Routes = [
  { matcher: portfolioMatcher, component: PortfolioComponent },
  // SEO for case studies is set by the page itself, from the case study data
  { path: 'product/case-studies/:slug', component: CaseStudyComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      // Scrolling is handled in AppComponent so a profile switch can keep the scroll position
      scrollPositionRestoration: 'disabled',
      anchorScrolling: 'disabled',
      // Lets a nav link scroll again to a section it already points at
      onSameUrlNavigation: 'reload',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
