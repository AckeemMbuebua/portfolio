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
    expect(compiled.querySelectorAll('nav a')).toHaveLength(5);
    expect(compiled.textContent).toContain('Développeur Front-end & UI/UX Designer');
    expect(compiled.textContent).not.toContain('Product Builder');
    expect(compiled.textContent).toContain(String(new Date().getFullYear()));
  });
});
