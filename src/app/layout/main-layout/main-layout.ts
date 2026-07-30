import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout implements AfterViewInit {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => this.scrollToFragment(event.urlAfterRedirects));
  }

  ngAfterViewInit(): void {
    this.scrollToFragment(this.router.url);
  }

  private scrollToFragment(url: string): void {
    const fragment = this.router.parseUrl(url).fragment;
    const view = this.document.defaultView;

    if (!fragment || !view) {
      return;
    }

    const scroll = (): void => {
      const target = this.document.getElementById(fragment);
      const root = this.document.documentElement;

      if (!target) {
        return;
      }

      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      target.scrollIntoView({ block: 'start' });
      root.style.scrollBehavior = previousScrollBehavior;
    };

    view.requestAnimationFrame(() => {
      scroll();
      view.setTimeout(scroll, 250);
      view.setTimeout(scroll, 750);
    });
  }
}
