import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MainLayout } from './main-layout';

describe('MainLayout', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayout],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should expose one main content landmark', () => {
    const fixture = TestBed.createComponent(MainLayout);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('main')).toHaveLength(1);
    expect(compiled.querySelector('main')?.id).toBe('main-content');
  });

  it('should provide a skip link to the main content', () => {
    const fixture = TestBed.createComponent(MainLayout);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector<HTMLAnchorElement>('.skip-link')?.hash).toBe('#main-content');
  });

  it('should expose the shared footer', () => {
    const fixture = TestBed.createComponent(MainLayout);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-footer')).toBeTruthy();
  });
});
