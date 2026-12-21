import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, Inject, OnInit, PLATFORM_ID, afterNextRender, computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { CASE_STUDIES } from '../../data/case-studies.data';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '../../data/engineering.data';
import { EXPERIENCE } from '../../data/experience.data';
import { CareerPath } from '../../data/models';
import { isCareerPath } from '../../data/profiles.data';
import { ACHIEVEMENTS, EDUCATION, PROFILE, RESUMES, SITE_DESCRIPTION, SITE_URL, SOCIAL_LINKS } from '../../data/site.data';
import { ProfileService } from '../../shared/profile.service';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioComponent implements OnInit {
  readonly me = PROFILE;
  readonly resumes = RESUMES;
  readonly featuredProjects = FEATURED_PROJECTS;
  readonly otherProjects = OTHER_PROJECTS;
  readonly experience = EXPERIENCE;
  readonly caseStudies = CASE_STUDIES;
  readonly education = EDUCATION;
  readonly achievements = ACHIEVEMENTS;
  readonly socials = SOCIAL_LINKS;
  readonly siteUrl = SITE_URL;
  readonly copied = signal(false);
  readonly lensName = computed(() => (this.profile.current() === 'engineering' ? 'Engineering' : 'Product'));

  // Set when the URL names no profile ("/", "/about", "/contact")
  private profileFromUrl: CareerPath | null = null;
  private sectionFromUrl: string | null = null;

  constructor(
    readonly profile: ProfileService,
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService,
    private destroyRef: DestroyRef,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    // After hydration, move URLs that don't name a profile ("/", "/about", "/contact") onto the
    // remembered profile's URL; the router then handles any section scroll via the fragment
    afterNextRender(() => {
      if (this.profileFromUrl) {
        return;
      }
      const target = this.profile.stored() ?? this.profile.current();
      if (target !== this.profile.current() || this.sectionFromUrl) {
        this.router.navigate(['/', target], { replaceUrl: true, fragment: this.sectionFromUrl ?? undefined });
      }
    });
  }

  ngOnInit(): void {
    // One route serves every profile URL, so this component stays mounted while switching
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const requested = params.get('profile');
      this.profileFromUrl = isCareerPath(requested) ? requested : null;
      this.sectionFromUrl = params.get('section');
      this.profile.set(this.profileFromUrl ?? this.profile.current(), { remember: !!this.profileFromUrl });

      const content = this.profile.content();
      this.seo.update(
        this.profileFromUrl
          ? { title: content.seo.title, description: content.seo.description, path: `/${this.profileFromUrl}` }
          : { title: 'Software Engineering & Product Management Portfolio', description: SITE_DESCRIPTION, path: '/' },
      );
    });
  }

  copyEmail(): void {
    if (!isPlatformBrowser(this.platformId) || !navigator.clipboard) {
      return;
    }
    navigator.clipboard.writeText(this.me.email).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    });
  }
}
