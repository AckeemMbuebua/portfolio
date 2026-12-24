import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { PORTFOLIO_PROJECTS } from '../../data/projects.data';
import { CONTACT_INFORMATION } from '../../data/contact.data';
import {
  DEFAULT_PAGE_DESCRIPTION,
  DEFAULT_PAGE_TITLE,
  SITE_ORIGIN,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_PATH,
} from '../../data/seo.data';

interface PageMetadata {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
  imagePath?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  robots?: 'index, follow' | 'noindex, follow';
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
    this.updatePersonStructuredData();
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        let route = this.activatedRoute.snapshot;

        while (route.firstChild) {
          route = route.firstChild;
        }

        const slug = route.paramMap.get('slug');
        const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);
        if (slug) {
          this.setPageMetadata({
            title: route.title ?? DEFAULT_PAGE_TITLE,
            description: project?.shortDescription ?? 'Cette étude de cas n’est pas disponible.',
            path: event.urlAfterRedirects,
            type: 'article',
            imagePath: project?.coverImage.src,
            imageAlt: project?.coverImage.alt,
            imageWidth: project?.coverImage.width,
            imageHeight: project?.coverImage.height,
            robots: project ? 'index, follow' : 'noindex, follow',
          });
          return;
        }
        this.setPageMetadata({
          title: route.title ?? DEFAULT_PAGE_TITLE,
          description:
            (route.data['seoDescription'] as string | undefined) ?? DEFAULT_PAGE_DESCRIPTION,
          path: event.urlAfterRedirects,
          robots:
            (route.data['seoRobots'] as PageMetadata['robots'] | undefined) ?? 'index, follow',
        });
      });
  }

  setPageMetadata(metadata: PageMetadata): void {
    const type = metadata.type ?? 'website';
    const canonicalUrl = this.createAbsoluteUrl(metadata.path ?? this.router.url);
    const socialImageUrl = this.createAbsoluteUrl(metadata.imagePath ?? SOCIAL_IMAGE_PATH);
    const socialImageAlt = metadata.imageAlt ?? SOCIAL_IMAGE_ALT;

    this.title.setTitle(metadata.title);
    this.meta.updateTag({ name: 'description', content: metadata.description });
    this.meta.updateTag({ name: 'robots', content: metadata.robots ?? 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: metadata.title });
    this.meta.updateTag({ property: 'og:description', content: metadata.description });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: socialImageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: socialImageAlt });
    this.meta.updateTag({
      property: 'og:image:width',
      content: String(metadata.imageWidth ?? 1200),
    });
    this.meta.updateTag({
      property: 'og:image:height',
      content: String(metadata.imageHeight ?? 630),
    });
    this.meta.updateTag({ name: 'twitter:title', content: metadata.title });
    this.meta.updateTag({ name: 'twitter:description', content: metadata.description });
    this.meta.updateTag({ name: 'twitter:image', content: socialImageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: socialImageAlt });
    this.updateCanonicalLink(canonicalUrl);
  }

  private createAbsoluteUrl(path: string): string {
    const normalizedPath = path.split(/[?#]/, 1)[0] || '/';
    return new URL(normalizedPath, SITE_ORIGIN).toString();
  }

  private updatePersonStructuredData(): void {
    const structuredData = this.document.getElementById('person-json-ld');

    if (!structuredData) {
      return;
    }

    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: CONTACT_INFORMATION.name,
      url: SITE_ORIGIN,
      image: this.createAbsoluteUrl('/images/profile/ackeem-mbuebua-portrait.webp'),
      jobTitle: 'Développeur Front-end et Designer graphique',
      email: `mailto:${CONTACT_INFORMATION.email}`,
      telephone: CONTACT_INFORMATION.phoneInternational,
      sameAs: [
        CONTACT_INFORMATION.githubUrl,
        CONTACT_INFORMATION.linkedinUrl,
        CONTACT_INFORMATION.instagramUrl,
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lubumbashi',
        addressCountry: 'CD',
      },
      knowsAbout: [
        'Angular',
        'TypeScript',
        'Tailwind CSS',
        'UI/UX Design',
        'Design graphique',
        'Identité visuelle',
        'Adobe Photoshop',
        'Adobe Illustrator',
      ],
    });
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
