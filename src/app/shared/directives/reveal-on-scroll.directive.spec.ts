import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RevealOnScrollDirective } from './reveal-on-scroll.directive';

@Component({
  imports: [RevealOnScrollDirective],
  template: '<div appReveal>Contenu</div>',
})
class RevealTestHost {}

describe('RevealOnScrollDirective', () => {
  it('should keep content visible when IntersectionObserver is unavailable', async () => {
    await TestBed.configureTestingModule({ imports: [RevealTestHost] }).compileComponents();

    const fixture = TestBed.createComponent(RevealTestHost);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('div').classList).toContain('reveal-visible');
  });
});
