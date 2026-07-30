import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PORTFOLIO_PROJECTS } from '../../../../data/projects.data';
import { ProjectCard } from './project-card';

describe('ProjectCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render project content and an accessible placeholder image', () => {
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', PORTFOLIO_PROJECTS[0]);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector('img');

    expect(compiled.querySelector('h3')?.textContent).toContain(PORTFOLIO_PROJECTS[0].title);
    expect(image?.alt).toContain('cinolu.org');
    expect(image?.getAttribute('loading')).toBe('eager');
    expect(compiled.querySelectorAll('app-technology-badge')).toHaveLength(3);
    expect(compiled.querySelector('.project-description')?.textContent).toContain(
      PORTFOLIO_PROJECTS[0].shortDescription,
    );
  });

  it('should link to the matching project detail page', () => {
    const fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput('project', PORTFOLIO_PROJECTS[0]);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.case-study-link') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/projets/cinolu');
    expect(PORTFOLIO_PROJECTS[0].hasDetailPage).toBe(true);
  });
});
