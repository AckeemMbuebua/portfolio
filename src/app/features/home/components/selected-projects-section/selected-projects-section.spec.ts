import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SelectedProjectsSection } from './selected-projects-section';

describe('SelectedProjectsSection', () => {
  it('should render two digital and two graphic featured works', async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedProjectsSection],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SelectedProjectsSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-project-card')).toHaveLength(2);
    expect(compiled.querySelectorAll('app-graphic-work-card')).toHaveLength(2);
    expect(compiled.textContent).toContain('JOMAIA TECH');
    expect(compiled.textContent).toContain('GoTaxi');
    expect(compiled.textContent).not.toContain('InfoQuiz');
    expect(compiled.textContent).not.toContain('Système de recensement');
    expect(compiled.querySelector<HTMLAnchorElement>('.all-works-link')?.getAttribute('href')).toBe(
      '/projets',
    );
    expect(compiled.querySelector('section')?.getAttribute('aria-labelledby')).toBe(
      'selected-projects-title',
    );
  });
});
