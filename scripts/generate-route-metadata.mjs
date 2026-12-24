import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

// Data modules contain no runtime imports. Reuse them without duplicating public content.
function readData(file) {
  const source = fs.readFileSync(`src/app/data/${file}.ts`, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  vm.runInNewContext(outputText, { exports }, { filename: file });
  return exports;
}

const seo = readData('seo.data');
const { PORTFOLIO_PROJECTS } = readData('projects.data');
const { CONTACT_INFORMATION: contact } = readData('contact.data');
const output = 'dist/portfolio/browser';
const template = fs.readFileSync(`${output}/index.html`, 'utf8');
const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const pages = [
  { route: '/', title: seo.DEFAULT_PAGE_TITLE, description: seo.DEFAULT_PAGE_DESCRIPTION },
  {
    route: '/projets',
    title: 'Projets web et design graphique — Ackeem Mbuebua',
    description:
      'Découvrez les projets numériques, les missions d’appui et les réalisations graphiques d’Ackeem Mbuebua.',
  },
  ...PORTFOLIO_PROJECTS.map((project) => ({
    route: `/projets/${project.slug}`,
    title: `${project.title} — Étude de cas | Ackeem Mbuebua`,
    description: project.shortDescription,
    image: project.coverImage,
  })),
];

for (const page of pages) {
  const url = new URL(page.route, seo.SITE_ORIGIN).href;
  const image = new URL(page.image?.src ?? seo.SOCIAL_IMAGE_PATH, seo.SITE_ORIGIN).href;
  const tags = {
    description: page.description,
    'og:title': page.title,
    'og:description': page.description,
    'og:type': page.image ? 'article' : 'website',
    'og:url': url,
    'og:image': image,
    'og:image:alt': page.image?.alt ?? seo.SOCIAL_IMAGE_ALT,
    'og:image:width': page.image?.width ?? 1200,
    'og:image:height': page.image?.height ?? 630,
    'twitter:title': page.title,
    'twitter:description': page.description,
    'twitter:image': image,
    'twitter:image:alt': page.image?.alt ?? seo.SOCIAL_IMAGE_ALT,
  };
  let html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`);
  html = html.replace(/<meta\b[^>]*>/g, (tag) => {
    const key = tag.match(/(?:name|property)="([^"]+)"/)?.[1];
    return key in tags ? tag.replace(/content="[^"]*"/, `content="${escape(tags[key])}"`) : tag;
  });
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">`);
  html = html.replace(
    /(<script id="person-json-ld" type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (_, start, json, end) => {
      const person = JSON.parse(json);
      Object.assign(person, {
        url: seo.SITE_ORIGIN,
        email: `mailto:${contact.email}`,
        telephone: contact.phoneInternational,
        sameAs: [contact.githubUrl, contact.linkedinUrl, contact.instagramUrl],
      });
      return start + JSON.stringify(person).replaceAll('<', '\\u003c') + end;
    },
  );
  const directory = path.join(output, page.route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'index.html'), html);
}
console.log(`Generated metadata for ${pages.length} public routes.`);
