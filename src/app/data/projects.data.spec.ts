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
    expect(
      PORTFOLIO_PROJECTS.slice(0, 2).every((project) => project.coverImage.endsWith('.webp')),
    ).toBe(true);
  });

  it('should feature only cinolu.org and Afrimmo on the home page', () => {
    expect(FEATURED_PROJECTS.map((project) => project.slug)).toEqual(['cinolu', 'groupe-afrimmo']);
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
    expect(SUPPORT_MISSIONS.every((mission) => !mission.liveUrl)).toBe(true);
  });

  it('should not expose the census project or Kyoni in the portfolio', () => {
    const data = JSON.stringify({ PORTFOLIO_PROJECTS, SUPPORT_MISSIONS });

    expect(data).not.toContain('recensement');
    expect(data).not.toContain('Kyoni');
  });

  it('should expose four valid graphic works with complete WebP covers', () => {
    const validCategories = [
      'Identité visuelle',
      'Identité de marque',
      'Supports de communication',
    ];
    const ids = GRAPHIC_WORKS.map((work) => work.id);

    expect(GRAPHIC_WORKS.map((work) => work.title)).toEqual([
      'JOMAIA TECH',
      'Oasis Electrical',
      'Arice Fashion',
      'GoTaxi',
    ]);
    expect(new Set(ids).size).toBe(GRAPHIC_WORKS.length);
    expect(GRAPHIC_WORKS.every((work) => validCategories.includes(work.category))).toBe(true);
    expect(GRAPHIC_WORKS.every((work) => work.coverImage.src.endsWith('.webp'))).toBe(true);
    expect(GRAPHIC_WORKS.every((work) => work.coverImage.alt.length > 0)).toBe(true);
    expect(
      GRAPHIC_WORKS.every(
        (work) => (work.coverImage.width ?? 0) > 0 && (work.coverImage.height ?? 0) > 0,
      ),
    ).toBe(true);
    expect(GRAPHIC_WORKS.filter((work) => work.featured).map((work) => work.title)).toEqual([
      'JOMAIA TECH',
      'GoTaxi',
    ]);
  });

  it('should provide four distinct gallery views for InfoQuiz', () => {
    const infoQuiz = PORTFOLIO_PROJECTS.find((project) => project.slug === 'infoquiz');

    expect(infoQuiz?.gallery).toHaveLength(4);
    expect(infoQuiz?.gallery.every((image) => image.alt.length > 0)).toBe(true);
  });
});
