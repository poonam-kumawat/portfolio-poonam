import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { CASE_STUDIES, CASE_STUDY_SECTIONS, findCaseStudy } from '../../data/case-studies.data';
import { CaseStudy } from '../../data/models';
import { ProfileService } from '../../shared/profile.service';
import { SeoService } from '../../shared/seo.service';

@Component({
  selector: 'app-case-study',
  templateUrl: './case-study.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyComponent implements OnInit {
  readonly sections = CASE_STUDY_SECTIONS;
  study?: CaseStudy;
  otherStudies: CaseStudy[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seo: SeoService,
    private profile: ProfileService,
    private cdr: ChangeDetectorRef,
    private destroyRef: DestroyRef,
  ) {}

  ngOnInit(): void {
    // Case studies belong to the Product Management profile
    this.profile.set('product');
    // The component is reused when moving between case studies, so follow the param
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(params => {
      const study = findCaseStudy(params.get('slug'));
      if (!study) {
        this.router.navigate(['/product'], { fragment: 'case-studies' });
        return;
      }
      this.study = study;
      this.otherStudies = CASE_STUDIES.filter(other => other.slug !== study.slug);
      this.seo.update({
        title: `${study.title} — Product Case Study`,
        description: study.summary,
        path: `/product/case-studies/${study.slug}`,
      });
      this.cdr.markForCheck();
    });
  }

  // Keeps card numbering consistent with the Product page listing
  caseIndex(study: CaseStudy): number {
    return CASE_STUDIES.indexOf(study);
  }
}
