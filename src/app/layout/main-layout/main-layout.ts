import { DOCUMENT, ViewportScroller } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet, Scroll as RouterScroll } from '@angular/router';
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
  private readonly viewportScroller = inject(ViewportScroller);
  private previousRootScrollBehavior: string | null = null;
  private restoreScrollBehaviorTimeout?: number;

  constructor() {
    this.viewportScroller.setOffset(() => {
      return [0, this.getHeaderHeight()];
    });

    this.router.events
      .pipe(
        filter((event): event is RouterScroll => event instanceof RouterScroll),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.scrollToFragment(this.router.url));
  }

  ngAfterViewInit(): void {
    this.scrollToFragment(this.router.url);
  }

  protected get mainContentHref(): string {
    return this.router.url.split('#')[0] + '#main-content';
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main-content')?.focus();
  }

  private scrollToFragment(url: string): void {
    const fragment = this.router.parseUrl(url).fragment;
    const view = this.document.defaultView;

    if (!fragment || !view) {
      return;
    }

    const root = this.document.documentElement;
    if (this.previousRootScrollBehavior === null) {
      this.previousRootScrollBehavior = root.style.scrollBehavior;
    }
    root.style.scrollBehavior = 'auto';

    if (this.restoreScrollBehaviorTimeout !== undefined) {
      view.clearTimeout(this.restoreScrollBehaviorTimeout);
    }

    this.restoreScrollBehaviorTimeout = view.setTimeout(() => {
      root.style.scrollBehavior = this.previousRootScrollBehavior ?? '';
      this.previousRootScrollBehavior = null;
      this.restoreScrollBehaviorTimeout = undefined;
    }, 3000);

    const scroll = (): void => {
      const target = this.document.getElementById(fragment);

      if (!target) {
        return;
      }

      let targetTop = 0;
      let currentElement: HTMLElement | null = target;

      while (currentElement && currentElement !== this.document.body) {
        targetTop += currentElement.offsetTop;
        currentElement =
          (currentElement.offsetParent as HTMLElement | null) ?? currentElement.parentElement;
      }

      view.scrollTo({
        top: Math.max(0, targetTop - this.getHeaderHeight()),
        behavior: 'auto',
      });
    };

    view.requestAnimationFrame(() => {
      scroll();
      view.setTimeout(scroll, 250);
      view.setTimeout(scroll, 750);
      view.setTimeout(scroll, 1500);
      view.setTimeout(scroll, 2500);
    });
  }

  private getHeaderHeight(): number {
    return (
      this.document.querySelector<HTMLElement>('.site-header')?.getBoundingClientRect().height ?? 0
    );
  }
}
