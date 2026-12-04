import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://atelier.atlasforge.space';
const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildPageHtml({ routePath, title, description, robots = 'index, follow', ogImage = `${BASE_URL}/forge-workshop.jpg`, jsonLd }) {
  const canonicalUrl = `${BASE_URL}${routePath === '/' ? '/' : routePath}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`);
  html = html.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  html = html.replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, `$1${escapeAttr(robots)}$2`);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${escapeAttr(canonicalUrl)}$2`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${escapeAttr(canonicalUrl)}$2`);
  html = html.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${escapeAttr(title)}$2`);
  html = html.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  html = html.replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${escapeAttr(ogImage)}$2`);
  html = html.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${escapeAttr(title)}$2`);
  html = html.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${escapeAttr(description)}$2`);
  html = html.replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${escapeAttr(ogImage)}$2`);

  if (jsonLd) {
    const ldTag = `    <script type="application/ld+json" id="page-jsonld">${JSON.stringify(jsonLd)}</script>\n  </head>`;
    html = html.replace('  </head>', ldTag);
  }

  return html;
}

const demos = [
  { slug: 'serrurier', trade: 'Serrurier', image: '/locksmith.jpg' },
  { slug: 'peintre', trade: 'Peintre', image: '/painter.jpg' },
  { slug: 'electricien', trade: 'Électricien', image: '/electrician.jpg' },
  { slug: 'charpentier', trade: 'Charpentier', image: '/carpenter.jpg' },
  { slug: 'solaire', trade: 'Solaire', image: '/solar.jpg' },
  { slug: 'chauffagiste', trade: 'Chauffagiste', image: '/heating.jpg' },
];

const routes = [
  {
    outFile: path.join(DIST_DIR, 'index.html'),
    routePath: '/',
    title: 'Atlas Forge | Sites web pour artisans',
    description:
      'Atlas Forge crée des sites web clairs et utiles pour les artisans. Explorez six boutiques de démonstration pour les métiers manuels.',
    robots: 'index, follow',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Atlas Forge',
        url: `${BASE_URL}/`,
        inLanguage: 'fr-FR',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Atlas Forge',
        url: `${BASE_URL}/`,
        email: 'Atelier.atlasforge@gmail.com',
        description: 'Studio web indépendant créant des sites clairs et utiles pour les artisans.',
        areaServed: 'FR',
      },
    ],
  },
  ...demos.map((d) => ({
    outFile: path.join(DIST_DIR, 'demo', d.slug, 'index.html'),
    routePath: `/demo/${d.slug}`,
    title: `${d.trade} — exemple de site | Atlas Forge`,
    description: `Découvrez une maquette de boutique pour ${d.trade.toLowerCase()}, créée par Atlas Forge. Les produits, zones et tarifs sont fictifs.`,
    robots: 'index, follow',
    ogImage: `${BASE_URL}${d.image}`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Atlas Forge', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: d.trade, item: `${BASE_URL}/demo/${d.slug}` },
        ],
      },
    ],
  })),
  {
    outFile: path.join(DIST_DIR, 'mentions-legales', 'index.html'),
    routePath: '/mentions-legales',
    title: 'Mentions légales | Atlas Forge',
    description: 'Mentions légales, éditeur, hébergeur et avertissement sur les démonstrations Atlas Forge.',
    robots: 'noindex, follow',
  },
  {
    outFile: path.join(DIST_DIR, 'politique-confidentialite', 'index.html'),
    routePath: '/politique-confidentialite',
    title: 'Politique de confidentialité | Atlas Forge',
    description: 'Politique de confidentialité et protection des données personnelles (RGPD) d’Atlas Forge.',
    robots: 'noindex, follow',
  },
  {
    outFile: path.join(DIST_DIR, 'politique-cookies', 'index.html'),
    routePath: '/politique-cookies',
    title: 'Politique relative aux cookies | Atlas Forge',
    description: 'Politique de gestion des cookies et traceurs sur Atlas Forge.',
    robots: 'noindex, follow',
  },
  {
    outFile: path.join(DIST_DIR, 'accessibilite', 'index.html'),
    routePath: '/accessibilite',
    title: 'Déclaration d’accessibilité | Atlas Forge',
    description: 'Engagement et déclaration d’accessibilité numérique d’Atlas Forge.',
    robots: 'noindex, follow',
  },
  {
    outFile: path.join(DIST_DIR, '404.html'),
    routePath: '/404',
    title: 'Page introuvable (404) | Atlas Forge',
    description: 'La page demandée est introuvable sur Atlas Forge.',
    robots: 'noindex, nofollow',
  },
];

for (const route of routes) {
  fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
  fs.writeFileSync(route.outFile, buildPageHtml(route), 'utf8');
}

console.log(`Prerendered ${routes.length} static route HTML files into dist/.`);
