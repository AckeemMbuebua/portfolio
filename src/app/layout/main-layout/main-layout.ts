import { DOCUMENT, ViewportScroller } from '@angular/common';
import {
  AfterRenderRef,
  Component,
  ElementRef,
  HostListener,
  Injector,
  afterNextRender,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  NavigationSkipped,
  NavigationSkippedCode,
  NavigationStart,
  Router,
  RouterOutlet,
} from '@angular/router';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly view = this.document.defaultView;
  private readonly positions = new Map<string, [number, number]>();
  private entryKey?: string;
  private lastPath?: string;
  private pendingScroll?: AfterRenderRef;

  constructor() {
    this.viewportScroller.setHistoryScrollRestoration('manual');
    this.viewportScroller.setOffset(() => [
      0,
      (this.document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0) + 12,
    ]);

    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.pendingScroll?.destroy();
        this.setScrollPending(false);
        this.savePosition();
      } else if (event instanceof NavigationEnd) {
        this.restoreEntry(event.urlAfterRedirects);
      } else if (
        event instanceof NavigationSkipped &&
        event.code === NavigationSkippedCode.IgnoredSameUrlNavigation
      ) {
        const fragment = this.router.parseUrl(event.url).fragment;
        this.scrollToFragment(fragment);
        if (!fragment) this.focusContent();
      }
    });
  }

  protected get mainContentHref(): string {
    return this.router.url.split('#')[0] + '#main-content';
  }

  protected skipToContent(event: Event): void {
    event.preventDefault();
    this.document.getElementById('main-content')?.focus();
  }

  @HostListener('window:pagehide')
  protected savePosition(): void {
    if (!this.entryKey) return;

    const position = this.viewportScroller.getScrollPosition();
    this.positions.set(this.entryKey, position);
    try {
      this.view?.sessionStorage.setItem(
        `portfolio-scroll:${this.entryKey}`,
        JSON.stringify(position),
      );
    } catch {
      // In-memory positions still work when browser storage is unavailable.
    }
  }

  private restoreEntry(url: string): void {
    const history = this.view?.history;
    const existingKey = history?.state?.portfolioScrollKey as string | undefined;
    const position = existingKey ? this.readPosition(existingKey) : undefined;
    const focusMain = Boolean(this.entryKey && !position);
    const fragment = this.router.parseUrl(url).fragment;
    const path = url.split(/[?#]/, 1)[0];
    const pathChanged = this.lastPath !== path;
    this.lastPath = path;
    this.entryKey =
      existingKey ?? this.view?.crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;

    if (history && this.entryKey && !existingKey) {
      history.replaceState({ ...history.state, portfolioScrollKey: this.entryKey }, '');
    }

    this.pendingScroll?.destroy();
    if (!pathChanged) {
      if (position) {
        this.viewportScroller.scrollToPosition(position, { behavior: 'instant' });
      } else {
        this.scrollToFragment(fragment);
        if (!fragment) this.focusContent();
      }
      return;
    }

    // A different outlet can be present before its styles and layout have settled.
    // Reveal it only when its restored position or anchor has been applied.
    this.setScrollPending(Boolean(position || fragment));
    if (!position && !fragment) {
      this.viewportScroller.scrollToPosition([0, 0], { behavior: 'instant' });
    }

    // The new outlet is rendered before calculating anchor or history coordinates.
    this.pendingScroll = afterNextRender(
      () => {
        this.setScrollPending(false);
        if (position) {
          this.viewportScroller.scrollToPosition(position, { behavior: 'instant' });
        } else {
          this.scrollToFragment(fragment);
          if (focusMain && !fragment) {
            this.focusContent();
          }
        }
      },
      { injector: this.injector },
    );
  }

  private setScrollPending(pending: boolean): void {
    this.host.nativeElement.classList.toggle('scroll-position-pending', pending);
  }

  private focusContent(): void {
    this.document.getElementById('main-content')?.focus({ preventScroll: true });
  }

  private scrollToFragment(fragment: string | null): void {
    const target = fragment ? this.document.getElementById(fragment) : null;
    if (target && fragment) {
      target.tabIndex = -1;
      this.viewportScroller.scrollToAnchor(fragment, { behavior: 'instant' });
    } else {
      this.viewportScroller.scrollToPosition([0, 0], { behavior: 'instant' });
    }
  }

  private readPosition(key: string): [number, number] | undefined {
    const position = this.positions.get(key);
    if (position) return position;

    try {
      const stored = JSON.parse(
        this.view?.sessionStorage.getItem(`portfolio-scroll:${key}`) ?? 'null',
      );
      if (Array.isArray(stored) && stored.length === 2 && stored.every(Number.isFinite)) {
        return [stored[0], stored[1]];
      }
    } catch {
      // A new or unavailable storage entry falls back to its route or anchor.
    }
    return undefined;
  }
}
