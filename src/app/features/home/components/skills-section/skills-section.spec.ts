import { TestBed } from '@angular/core/testing';
import { SkillsSection } from './skills-section';

describe('SkillsSection', () => {
  it('should render three focused groups and no more than fifteen skills', async () => {
    await TestBed.configureTestingModule({ imports: [SkillsSection] }).compileComponents();

    const fixture = TestBed.createComponent(SkillsSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.skill-group')).toHaveLength(3);
    expect(compiled.querySelectorAll('.skill-group li')).toHaveLength(15);
    expect(compiled.textContent).toContain('Angular');
    expect(compiled.textContent).toContain('Adobe Illustrator');
    expect(compiled.textContent).not.toContain('Flutter');
    expect(compiled.textContent).not.toContain('Express.js');
    expect(compiled.textContent).not.toContain('MariaDB');
    expect(compiled.querySelector('.practice-levels')).toBeNull();
  });
});
