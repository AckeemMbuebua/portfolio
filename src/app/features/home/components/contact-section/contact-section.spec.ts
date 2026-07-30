import { TestBed } from '@angular/core/testing';
import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  it('should render nothing before real contact details are configured', async () => {
    await TestBed.configureTestingModule({ imports: [ContactSection] }).compileComponents();

    const fixture = TestBed.createComponent(ContactSection);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('section')).toBeNull();
    expect(compiled.textContent).not.toContain('Coordonnées à venir');
    expect(compiled.textContent).not.toContain('Contact bientôt disponible');
    expect(compiled.querySelector('form')).toBeNull();
    expect(compiled.querySelector('button')).toBeNull();
  });

  it('should render configured contact links without a fake form', async () => {
    await TestBed.configureTestingModule({ imports: [ContactSection] }).compileComponents();

    const fixture = TestBed.createComponent(ContactSection);
    fixture.componentRef.setInput('information', {
      email: 'contact@example.com',
      github: 'https://github.com/example',
      location: 'Lubumbashi, RDC',
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('section#contact')).toBeTruthy();
    expect(compiled.querySelectorAll('.contact-links a')).toHaveLength(2);
    expect(compiled.querySelector<HTMLAnchorElement>('a[href^="mailto:"]')?.href).toContain(
      'contact@example.com',
    );
    expect(compiled.querySelector('form')).toBeNull();
  });
});
