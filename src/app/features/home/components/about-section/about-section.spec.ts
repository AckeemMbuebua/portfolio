import { TestBed } from '@angular/core/testing';
import { AboutSection } from './about-section';

describe('AboutSection', () => {
  it('should render one concise paragraph and three professional highlights', async () => {
    await TestBed.configureTestingModule({ imports: [AboutSection] }).compileComponents();

    const fixture = TestBed.createComponent(AboutSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.about-copy > p')).toHaveLength(1);
    expect(compiled.querySelectorAll('.details-panel li')).toHaveLength(3);
    expect(compiled.textContent).toContain('Développeur front-end chez CINOLU');
    expect(compiled.textContent).not.toContain('Flutter');
    expect(compiled.textContent).not.toContain('Smart Concept RDC');
    expect(compiled.querySelector('button')).toBeNull();
  });
});
