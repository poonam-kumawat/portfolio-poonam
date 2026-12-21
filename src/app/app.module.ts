import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SiteFooterComponent } from './layout/site-footer.component';
import { SiteHeaderComponent } from './layout/site-header.component';
import { CaseStudyComponent } from './pages/case-study/case-study.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { CaseStudyCardComponent } from './shared/case-study-card.component';
import { CaseStudyFeatureComponent } from './shared/case-study-feature.component';
import { ExperienceTimelineComponent } from './shared/experience-timeline.component';
import { IconComponent } from './shared/icon.component';
import { KeyedDirective } from './shared/keyed.directive';
import { ProfileSwitcherComponent } from './shared/profile-switcher.component';
import { ProjectCardComponent } from './shared/project-card.component';
import { ResumeButtonComponent } from './shared/resume-button.component';
import { RevealDirective } from './shared/reveal.directive';
import { SectionHeaderComponent } from './shared/section-header.component';

@NgModule({
  declarations: [
    AppComponent,
    SiteHeaderComponent,
    SiteFooterComponent,
    PortfolioComponent,
    CaseStudyComponent,
    IconComponent,
    ProfileSwitcherComponent,
    RevealDirective,
    KeyedDirective,
    SectionHeaderComponent,
    ResumeButtonComponent,
    ExperienceTimelineComponent,
    ProjectCardComponent,
    CaseStudyCardComponent,
    CaseStudyFeatureComponent,
  ],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideClientHydration()],
  bootstrap: [AppComponent],
})
export class AppModule {}
