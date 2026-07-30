import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  it('should render navigation and the current year', async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('nav a')).toHaveLength(4);
    expect(compiled.textContent).toContain('Développeur Front-end & Designer graphique');
    expect(compiled.textContent).toContain('UI/UX · Identité visuelle · Interfaces web');
    expect(compiled.textContent).not.toContain('Product Builder');
    expect(compiled.textContent).toContain(String(new Date().getFullYear()));
  });
});
