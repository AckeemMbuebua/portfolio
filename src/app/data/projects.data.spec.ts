import {
  FEATURED_PROJECTS,
  GRAPHIC_WORKS,
  PORTFOLIO_PROJECTS,
  SUPPORT_MISSIONS,
} from './projects.data';

describe('portfolio project data', () => {
  it('should contain three detailed main projects with unique slugs', () => {
    const slugs = PORTFOLIO_PROJECTS.map((project) => project.slug);

    expect(PORTFOLIO_PROJECTS).toHaveLength(3);
    expect(new Set(slugs).size).toBe(PORTFOLIO_PROJECTS.length);
    expect(PORTFOLIO_PROJECTS.every((project) => project.hasDetailPage)).toBe(true);
    expect(PORTFOLIO_PROJECTS.every((project) => project.coverImage.endsWith('.png'))).toBe(true);
  });

  it('should feature cinolu.org, Afrimmo and InfoQuiz', () => {
    expect(FEATURED_PROJECTS.map((project) => project.slug)).toEqual([
      'cinolu',
      'groupe-afrimmo',
      'infoquiz',
    ]);
  });

  it('should use the exact cinolu.org name and public URL', () => {
    const cinolu = PORTFOLIO_PROJECTS.find((project) => project.slug === 'cinolu');

    expect(cinolu?.title).toBe('cinolu.org');
    expect(cinolu?.coverImageAlt).toContain('cinolu.org');
    expect(cinolu?.liveUrl).toBe('https://cinolu.org');
  });

  it('should separate the two Ukamili support missions from detailed projects', () => {
    expect(SUPPORT_MISSIONS.map((mission) => mission.title)).toEqual([
      'Ukamili DigiPulse',
      'Ukamili Deal Room',
    ]);
    expect(SUPPORT_MISSIONS.every((mission) => !('slug' in mission))).toBe(true);
    expect(SUPPORT_MISSIONS.every((mission) => mission.hasDetailPage === false)).toBe(true);
    expect(SUPPORT_MISSIONS.every((mission) => mission.coverImage.endsWith('.png'))).toBe(true);
    expect(SUPPORT_MISSIONS.map((mission) => mission.liveUrl)).toEqual([
      'URL_UKAMILI_DIGIPULSE_A_REMPLACER',
      'URL_UKAMILI_DEAL_ROOM_A_REMPLACER',
    ]);
  });

  it('should not expose the census project or Kyoni in the portfolio', () => {
    const data = JSON.stringify({ PORTFOLIO_PROJECTS, SUPPORT_MISSIONS });

    expect(data).not.toContain('recensement');
    expect(data).not.toContain('Kyoni');
  });

  it('should expose four lightweight graphic works with one WebP cover each', () => {
    expect(GRAPHIC_WORKS.map((work) => work.title)).toEqual([
      'JOMAIA TECH',
      'Oasis Electrical',
      'Arice Fashion',
      'GoTaxi',
    ]);
    expect(GRAPHIC_WORKS.every((work) => work.coverImage.endsWith('.webp'))).toBe(true);
    expect(GRAPHIC_WORKS.every((work) => work.imageWidth > 0 && work.imageHeight > 0)).toBe(true);
  });
});
