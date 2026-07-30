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

  it('should present the focused front-end and UI/UX positioning', () => {
    const fixture = TestBed.createComponent(HeroSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ackeem');
    expect(compiled.textContent).toContain('Développeur Front-end & UI/UX Designer');
    expect(compiled.textContent).not.toContain('Product Builder');
    expect(compiled.textContent).not.toContain('Télécharger mon CV');
    expect(compiled.querySelectorAll('.hero-actions a')).toHaveLength(2);
  });
});
