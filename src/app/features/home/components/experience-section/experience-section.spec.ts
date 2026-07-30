import { TestBed } from '@angular/core/testing';
import { ExperienceSection } from './experience-section';

describe('ExperienceSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ExperienceSection] }).compileComponents();
  });

  it('should render the three documented experiences', () => {
    const fixture = TestBed.createComponent(ExperienceSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.experience-item')).toHaveLength(3);
    expect(compiled.textContent).toContain('Depuis juillet 2025');
    expect(compiled.textContent).toContain('Avril à juillet 2024');
    expect(compiled.querySelector('.education')).toBeTruthy();
    expect(compiled.textContent).toContain('Développeur web & mobile');
    expect(compiled.textContent).toContain('Kadea');
    expect(compiled.textContent).toContain('2024');
  });

  it('should not invent a period for Smart Concept RDC', () => {
    const fixture = TestBed.createComponent(ExperienceSection);
    fixture.detectChanges();

    const cards = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.experience-item'),
    ];
    const smartConcept = cards.find((card) => card.textContent?.includes('Smart Concept RDC'));

    expect(smartConcept).toBeTruthy();
    expect(smartConcept?.querySelector('.experience-period')).toBeNull();
  });
});
