import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SelectedProjectsSection } from './selected-projects-section';

describe('SelectedProjectsSection', () => {
  it('should render the three featured projects', async () => {
    await TestBed.configureTestingModule({
      imports: [SelectedProjectsSection],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(SelectedProjectsSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-project-card')).toHaveLength(3);
    expect(compiled.textContent).toContain('InfoQuiz');
    expect(compiled.textContent).not.toContain('Système de recensement');
  });
});
