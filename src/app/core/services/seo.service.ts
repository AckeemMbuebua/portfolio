import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export const DEFAULT_PAGE_TITLE =
  'Ackeem Mbuebua — Développeur Front-end et UI/UX Designer à Lubumbashi';
export const DEFAULT_PAGE_DESCRIPTION =
  'Portfolio d’Ackeem Mbuebua, développeur front-end et UI/UX Designer basé à Lubumbashi. Découvrez ses projets web et ses contributions à l’amélioration de plateformes numériques.';

interface PageMetadata {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private initialized = false;

  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.initialized = true;
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        let route = this.activatedRoute.snapshot;

        while (route.firstChild) {
          route = route.firstChild;
        }

        this.setPageMetadata({
          title: route.title ?? DEFAULT_PAGE_TITLE,
          description:
            (route.data['seoDescription'] as string | undefined) ?? DEFAULT_PAGE_DESCRIPTION,
          path: event.urlAfterRedirects,
        });
      });
  }

  setPageMetadata(metadata: PageMetadata): void {
    const type = metadata.type ?? 'website';
    const canonicalUrl = this.createAbsoluteUrl(metadata.path ?? this.router.url);
    const socialImageUrl = this.createAbsoluteUrl('/og.png');

    this.title.setTitle(metadata.title);
    this.meta.updateTag({ name: 'description', content: metadata.description });
    this.meta.updateTag({ property: 'og:title', content: metadata.title });
    this.meta.updateTag({ property: 'og:description', content: metadata.description });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: socialImageUrl });
    this.meta.updateTag({ name: 'twitter:title', content: metadata.title });
    this.meta.updateTag({ name: 'twitter:description', content: metadata.description });
    this.meta.updateTag({ name: 'twitter:image', content: socialImageUrl });
    this.updateCanonicalLink(canonicalUrl);
  }

  private createAbsoluteUrl(path: string): string {
    const normalizedPath = path.split(/[?#]/, 1)[0] || '/';
    return new URL(normalizedPath, this.document.location.origin).toString();
  }

  private updateCanonicalLink(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }

    canonical.href = url;
  }
}
