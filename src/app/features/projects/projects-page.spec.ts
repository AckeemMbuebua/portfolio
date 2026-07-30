import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SUPPORT_MISSIONS } from '../../data/projects.data';
import { ProjectsPage } from './projects-page';

describe('ProjectsPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render three main projects without filters or counters', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-project-card')).toHaveLength(3);
    expect(compiled.querySelector('.project-filters')).toBeNull();
    expect(compiled.textContent).not.toContain('projets documentés');
    expect(compiled.textContent).not.toContain('Système de recensement');
    expect(compiled.querySelectorAll('.projects-anchor-navigation a')).toHaveLength(3);
    expect(
      [...compiled.querySelectorAll<HTMLAnchorElement>('.projects-anchor-navigation a')].map(
        (link) => link.hash,
      ),
    ).toEqual(['#developpement', '#graphisme', '#missions-appui']);
  });

  it('should render the two Ukamili missions separately without broken external links', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const missions = [...compiled.querySelectorAll<HTMLElement>('.support-card')];

    expect(missions).toHaveLength(2);
    expect(missions[0].textContent).toContain('Ukamili DigiPulse');
    expect(missions[1].textContent).toContain('Ukamili Deal Room');
    expect(compiled.querySelectorAll('.support-media img')).toHaveLength(2);
    expect(compiled.querySelectorAll('.support-media img[loading="eager"]')).toHaveLength(2);
    expect(compiled.querySelector('.support-grid a')).toBeNull();
    expect(compiled.textContent).not.toContain('URL publique à fournir');
    expect(compiled.textContent).not.toContain('URL_UKAMILI');
  });

  it('should render the four graphic works with one directly loaded image each', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cards = [...compiled.querySelectorAll<HTMLElement>('app-graphic-work-card')];

    expect(cards).toHaveLength(4);
    expect(cards.map((card) => card.querySelector('h3')?.textContent?.trim())).toEqual([
      'JOMAIA TECH',
      'Oasis Electrical',
      'Arice Fashion',
      'GoTaxi',
    ]);
    expect(compiled.querySelectorAll('.graphic-work-card__media img')).toHaveLength(4);
    expect(
      compiled.querySelectorAll('.graphic-work-card__media img[loading="eager"]'),
    ).toHaveLength(4);
    expect(compiled.querySelectorAll('.graphic-work-card__action')).toHaveLength(4);
    expect(compiled.querySelector('.graphic-work-card a')).toBeNull();
  });

  it('should place graphic design before support missions', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const graphicSection = compiled.querySelector('#graphisme')!;
    const supportSection = compiled.querySelector('#missions-appui')!;

    expect(
      graphicSection.compareDocumentPosition(supportSection) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('should render a secure external action when a mission has a public URL', () => {
    const fixture = TestBed.createComponent(ProjectsPage);
    Object.defineProperty(fixture.componentInstance, 'supportMissions', {
      value: [{ ...SUPPORT_MISSIONS[0], liveUrl: 'https://example.com' }],
    });
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.support-link') as HTMLAnchorElement;
    expect(link.textContent).toContain('Voir le site');
    expect(link.getAttribute('href')).toBe('https://example.com');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
