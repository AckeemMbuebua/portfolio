import { DOCUMENT } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  Renderer2,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MAIN_NAVIGATION } from '../../core/constants/navigation.constants';
import { MobileNavigation } from '../mobile-navigation/mobile-navigation';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, MobileNavigation],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly desktopNavigationItems = MAIN_NAVIGATION.filter(
    (item) => item.fragment !== 'contact',
  );
  protected readonly mobileNavigationItems = MAIN_NAVIGATION;
  protected readonly isScrolled = signal(false);
  protected readonly isMobileNavigationOpen = signal(false);

  @ViewChild('menuToggle') private menuToggle?: ElementRef<HTMLButtonElement>;

  private readonly document = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  constructor() {
    effect(() => {
      if (this.isMobileNavigationOpen()) {
        this.renderer.setStyle(this.document.body, 'overflow', 'hidden');
      } else {
        this.renderer.removeStyle(this.document.body, 'overflow');
      }
    });
  }

  protected toggleMobileNavigation(): void {
    if (this.isMobileNavigationOpen()) {
      this.closeMobileNavigation();
      return;
    }

    this.isMobileNavigationOpen.set(true);
    this.document.defaultView?.setTimeout(() => {
      this.document
        .querySelector<HTMLAnchorElement>('#mobile-navigation .navigation-links a')
        ?.focus();
    }, 0);
  }

  protected closeMobileNavigation(): void {
    this.isMobileNavigationOpen.set(false);
    if (this.document.activeElement?.closest('#mobile-navigation')) {
      queueMicrotask(() => this.menuToggle?.nativeElement.focus());
    }
  }

  @HostListener('document:keydown', ['$event'])
  protected onNavigationKeydown(event: KeyboardEvent): void {
    if (!this.isMobileNavigationOpen() || event.key !== 'Tab') return;
    const toggle = this.menuToggle?.nativeElement;
    const links = this.document.querySelectorAll<HTMLAnchorElement>('#mobile-navigation a');
    const last = links.item(links.length - 1);
    if (event.shiftKey && this.document.activeElement === toggle) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && this.document.activeElement === last) {
      event.preventDefault();
      toggle?.focus();
    }
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 16);
  }

  @HostListener('window:resize')
  protected onWindowResize(): void {
    if (window.innerWidth >= 1024) {
      this.closeMobileNavigation();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscapeKey(): void {
    if (this.isMobileNavigationOpen()) {
      this.closeMobileNavigation();
      queueMicrotask(() => this.menuToggle?.nativeElement.focus());
    }
  }
}
