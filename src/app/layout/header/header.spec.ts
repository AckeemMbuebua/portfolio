import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Header } from './header';

@Component({ template: '' })
class RouteStub {}

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([{ path: '', component: RouteStub }])],
    }).compileComponents();
  });

  it('should render the brand and primary navigation', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand-name')?.textContent).toContain('Ackeem Mbuebua');
    expect(compiled.querySelectorAll('.desktop-navigation a')).toHaveLength(4);
    expect(compiled.textContent).toContain('Réalisations');
    const contactLink = compiled.querySelector<HTMLAnchorElement>('.contact-link');
    expect(contactLink).toBeTruthy();
    expect(contactLink?.textContent).toContain('Me contacter');
  });

  it('should mark only the matching section as active', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/#parcours');

    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const activeLinks = [
      ...compiled.querySelectorAll<HTMLAnchorElement>('.desktop-navigation a[aria-current="page"]'),
    ];

    expect(activeLinks).toHaveLength(1);
    expect(activeLinks[0].textContent?.trim()).toBe('Parcours');
  });

  it('should toggle the mobile navigation', () => {
    const fixture = TestBed.createComponent(Header);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('.menu-toggle') as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('#mobile-navigation')).toBeTruthy();
  });
});
