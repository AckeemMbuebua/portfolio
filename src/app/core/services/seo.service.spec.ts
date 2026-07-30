import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { DEFAULT_PAGE_DESCRIPTION, DEFAULT_PAGE_TITLE, SeoService } from './seo.service';

describe('SeoService', () => {
  it('should use the front-end and graphic design positioning by default', () => {
    expect(DEFAULT_PAGE_TITLE).toContain('Développeur Front-end et Designer graphique');
    expect(DEFAULT_PAGE_DESCRIPTION).toContain('travaux UI/UX');
    expect(DEFAULT_PAGE_DESCRIPTION).toContain('créations visuelles');
  });

  it('should update page, social and canonical metadata', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });

    const service = TestBed.inject(SeoService);
    const title = TestBed.inject(Title);
    const meta = TestBed.inject(Meta);
    const document = TestBed.inject(DOCUMENT);

    service.setPageMetadata({
      title: 'Projets — Ackeem Mbuebua',
      description: 'Une sélection de projets numériques.',
      path: '/projets?filtre=web',
    });

    expect(title.getTitle()).toBe('Projets — Ackeem Mbuebua');
    expect(meta.getTag('name="description"')?.content).toBe('Une sélection de projets numériques.');
    const expectedUrl = new URL('/projets', document.location.origin).toString();

    expect(meta.getTag('property="og:url"')?.content).toBe(expectedUrl);
    expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
      expectedUrl,
    );
  });
});
