import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AppModule } from './app.module';
import { AppComponent } from './app.component';
import { ProfileService } from './shared/profile.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule, RouterTestingModule],
    }).compileComponents();
  });

  const navLabels = (root: HTMLElement) =>
    Array.from(root.querySelectorAll('nav[aria-label="Primary"] a')).map(link => link.textContent?.trim());

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  const sections = ['Home', 'About', 'Experience', 'Work', 'Skills', 'Education', 'Contact'];

  it('should render the single portfolio navigation', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(navLabels(fixture.nativeElement)).toEqual(sections);
  });

  it('should keep the same navigation when the profile switches', () => {
    const fixture = TestBed.createComponent(AppComponent);
    TestBed.inject(ProfileService).set('product', { remember: false });
    fixture.detectChanges();
    expect(navLabels(fixture.nativeElement)).toEqual(sections);
    const checked = fixture.nativeElement.querySelector('[role="radio"][aria-checked="true"]');
    expect(checked.textContent.trim()).toBe('Product Management');
  });
});
