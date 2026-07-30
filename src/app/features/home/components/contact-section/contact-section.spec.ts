import { TestBed } from '@angular/core/testing';
import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  it('should not show a form before real contact details are configured', async () => {
    await TestBed.configureTestingModule({ imports: [ContactSection] }).compileComponents();

    const fixture = TestBed.createComponent(ContactSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(
      'Mes coordonnées professionnelles seront ajoutées prochainement.',
    );
    expect(compiled.querySelector('form')).toBeNull();
    expect(compiled.querySelector('button')).toBeNull();
  });
});
