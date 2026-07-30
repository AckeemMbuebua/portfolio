import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PORTFOLIO_PROJECTS } from '../../data/projects.data';
import { ProjectDetailPage } from './project-detail-page';

describe('ProjectDetailPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  for (const project of PORTFOLIO_PROJECTS) {
    it(`should resolve the ${project.slug} project`, () => {
      const fixture = TestBed.createComponent(ProjectDetailPage);
      fixture.componentRef.setInput('slug', project.slug);
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelector('h1')?.textContent).toContain(project.title);
      expect(
        compiled.querySelector('#project-presentation-title')?.parentElement?.nextElementSibling
          ?.textContent,
      ).toContain(project.shortDescription);
    });
  }

  it('should render only the four concise case-study sections', () => {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'cinolu');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.case-study-section')).toHaveLength(4);
    expect(compiled.querySelector('#project-contributions-title')).toBeTruthy();
    expect(compiled.querySelector('#project-challenges-title')).toBeNull();
    expect(compiled.querySelector('#project-solutions-title')).toBeNull();
    expect(compiled.querySelector('#project-gallery-title')).toBeNull();
  });

  it('should expose the secure public cinolu.org link', () => {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'cinolu');
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.project-live-link') as HTMLAnchorElement;
    expect(link.textContent).toContain('Voir le site');
    expect(link.getAttribute('href')).toBe('https://cinolu.org');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('should render the four verified InfoQuiz gallery views', () => {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'infoquiz');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.project-gallery figure')).toHaveLength(4);
    expect(compiled.querySelectorAll('.project-gallery img[loading="lazy"]')).toHaveLength(4);
    expect(compiled.textContent).toContain('Tableau de bord administrateur');
    expect(compiled.textContent).toContain('Tableau de bord étudiant');
  });

  it.each(['ukamili-digipulse', 'ukamili-deal-room', 'recensement'])(
    'should not create a detail page for %s',
    (slug) => {
      const fixture = TestBed.createComponent(ProjectDetailPage);
      fixture.componentRef.setInput('slug', slug);
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('#project-not-found-title')).toBeTruthy();
    },
  );

  it('should not create detail pages for old support mission slugs', () => {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'ukamili');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#project-not-found-title')).toBeTruthy();
  });

  it('should expose a clear fallback for an unknown slug', () => {
    const fixture = TestBed.createComponent(ProjectDetailPage);
    fixture.componentRef.setInput('slug', 'projet-inconnu');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#project-not-found-title')?.textContent).toContain(
      'pas disponible',
    );
    expect(compiled.querySelector('a')?.getAttribute('href')).toBe('/projets');
  });
});
