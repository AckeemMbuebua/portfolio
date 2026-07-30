import { TestBed } from '@angular/core/testing';
import { ServicesSection } from './services-section';

describe('ServicesSection', () => {
  it('should render only the three concise services', async () => {
    await TestBed.configureTestingModule({ imports: [ServicesSection] }).compileComponents();

    const fixture = TestBed.createComponent(ServicesSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.service-card')).toHaveLength(3);
    expect(compiled.textContent).toContain('UI/UX et optimisation d’interfaces');
    expect(compiled.textContent).toContain('Design graphique et identité visuelle');
    expect(compiled.textContent).not.toContain('Développement mobile');
    expect(compiled.querySelector('.service-card ul')).toBeNull();
  });
});
