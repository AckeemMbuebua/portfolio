import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFoundPage } from './not-found-page';

describe('NotFoundPage', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundPage],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should offer routes back to the portfolio', () => {
    const fixture = TestBed.createComponent(NotFoundPage);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = [...compiled.querySelectorAll<HTMLAnchorElement>('a')];

    expect(compiled.querySelector('h1')?.textContent).toContain('Cette page n’existe pas');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['/', '/projets']);
  });
});
