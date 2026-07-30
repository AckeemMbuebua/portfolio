import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSection],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should present the front-end and graphic design positioning', () => {
    const fixture = TestBed.createComponent(HeroSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ackeem');
    expect(compiled.textContent).toContain('Développeur Front-end & Designer graphique');
    expect(compiled.textContent).toContain('UI/UX · Identité visuelle · Interfaces web');
    expect(compiled.textContent).not.toContain('Product Builder');
    expect(compiled.textContent).not.toContain('Développeur Mobile');
    expect(compiled.textContent).not.toContain('Télécharger mon CV');
    expect(compiled.querySelectorAll('.hero-actions a')).toHaveLength(1);
    expect(compiled.querySelector<HTMLAnchorElement>('.hero-actions a')?.getAttribute('href')).toBe(
      '/projets',
    );
    expect(compiled.querySelector<HTMLImageElement>('.profile-portrait')?.alt).toBe(
      'Portrait d’Ackeem Mbuebua',
    );
    expect(compiled.textContent).not.toContain('Disponible pour collaborer');
  });

  it('should show contact and availability actions only with real contact information', () => {
    const fixture = TestBed.createComponent(HeroSection);
    fixture.componentRef.setInput('contactInformation', {
      email: 'contact@example.com',
      location: 'Lubumbashi, RDC',
      availableForWork: true,
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.hero-actions a')).toHaveLength(2);
    expect(compiled.textContent).toContain('Me contacter');
    expect(compiled.textContent).toContain('Disponible pour collaborer');
  });
});
