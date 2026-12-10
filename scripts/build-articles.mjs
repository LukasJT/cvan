import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { illustratedArticles } from '../content/illustrated-articles.mjs';

const site = 'https://celestialvisibility.com';
const library = '/articles/';
const brand = 'Celestial Visibility Analysis Network';
const defaultPreview = { path: '/og-image.png', width: 1200, height: 630,
  alt: 'CVAN insignia on a deep blue night-sky background' };
const nasaSky = ['NASA Skywatching FAQ', 'https://science.nasa.gov/skywatching/faq/'];
const usnoTwilight = ['U.S. Naval Observatory rise, set and twilight definitions', 'https://aa.usno.navy.mil/faq/RST_defs'];
const noaaOval = ['NOAA auroral oval forecast', 'https://www.spaceweather.gov/products/aurora-30-minute-forecast'];
const meteorCalendar = ['International Meteor Organization shower calendar', 'https://www.imo.net/calendar/'];

const topics = [
  { key: 'aurora', name: 'Northern and southern lights', tab: 'aurora', action: 'Check the aurora forecast',
    guide: ['/guides/aurora/', 'How to read an aurora forecast'],
    sources: [['NOAA aurora viewing tips', 'https://www.spaceweather.gov/content/tips-viewing-aurora'], noaaOval] },
  { key: 'milky-way', name: 'Milky Way', tab: 'milkyway', action: 'Check Milky Way visibility',
    guide: ['/guides/milky-way/', 'Milky Way viewing guide'],
    sources: [['NASA Night Sky Notes on the Milky Way', 'https://nightsky.jpl.nasa.gov/documents/2076/Aug25_Milky%20Way_Refresh.pdf'], nasaSky] },
  { key: 'constellations', name: 'Constellations', tab: 'constellations', action: 'Find constellations in your sky',
    sources: [['International Astronomical Union constellation charts', 'https://www.iau.org/IAU/Astronomy-FAQs/Constellations.aspx']] },
  { key: 'moon', name: 'Moon and twilight', tab: 'moonsun', action: 'Check Moon and twilight times',
    sources: [['NASA Moon phases', 'https://science.nasa.gov/moon/moon-phases/'], usnoTwilight] },
  { key: 'planets', name: 'Planets', tab: 'solarsystem', action: 'Find planets in your sky',
    relatedTopic: ['comets', 'Comet observing guides'],
    sources: [nasaSky, ['NASA Skywatching', 'https://science.nasa.gov/skywatching/']] },
  { key: 'comets', name: 'Comet observing', tab: 'solarsystem', action: 'Open CVAN’s Planets tab',
    relatedTopic: ['weather', 'Weather and viewing conditions'],
    sources: [['NASA comet facts', 'https://science.nasa.gov/solar-system/comets/facts/'],
      ['JPL Horizons ephemeris', 'https://ssd.jpl.nasa.gov/horizons/app.html'],
      ['JPL Horizons reference manual', 'https://ssd.jpl.nasa.gov/horizons/manual.html']] },
  { key: 'meteors', name: 'Meteor showers', tab: 'overview', action: 'Check local stargazing conditions',
    sources: [meteorCalendar, ['NASA meteors and meteorites', 'https://science.nasa.gov/solar-system/meteors-meteorites/']] },
  { key: 'deep-sky', name: 'Galaxies, nebulae and clusters', tab: 'deepsky', action: 'Check deep-sky visibility',
    relatedTopic: ['binoculars', 'Binocular stargazing guides'],
    sources: [['NASA Hubble Messier catalog', 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/'],
      ['NASA Hubble Caldwell catalog', 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/']] },
  { key: 'binoculars', name: 'Binocular stargazing', tab: 'deepsky', action: 'Explore deep-sky targets',
    relatedTopic: ['telescopes', 'Telescope observing guides'],
    sources: [['NASA Night Sky Network on binoculars', 'https://science.nasa.gov/solar-system/skywatching/night-sky-network/binoculars-a-great-first-telescope/'],
      ['NASA on the Hyades and Pleiades', 'https://science.nasa.gov/solar-system/skywatching/night-sky-network/spot-the-young-stars-of-the-hyades-and-pleiades/'],
      ['NASA Moon viewing tips', 'https://science.nasa.gov/moon/viewing-tips/'],
      ['Nikon center-focus binocular instructions', 'https://imaging.nikon.com/sport-optics/guide/binoculars/using/using_01/']] },
  { key: 'telescopes', name: 'Telescope observing', tab: 'deepsky', action: 'Explore telescope targets',
    relatedTopic: ['binoculars', 'Binocular stargazing guides'],
    sources: [['NASA on telescope magnification', 'https://assets.science.nasa.gov/content/dam/science/hpd/heat/space-math/10Page41.pdf'],
      ['Celestron finder alignment instructions', 'https://www.celestron.com/blogs/knowledgebase/aligning-your-celestron-finderscope-a-step-by-step-guide'],
      ['Celestron on eyepieces and diagonals', 'https://www.celestron.com/pages/how-to-choose-the-right-telescope-accessories'],
      ['NASA Moon viewing tips', 'https://science.nasa.gov/moon/viewing-tips/']] },
  { key: 'dark-skies', name: 'Dark skies and light pollution', tab: 'overview', action: 'Check darkness and cloud cover',
    guide: ['/guides/bortle-scale/', 'The Bortle light pollution scale'],
    sources: [['DarkSky International on light pollution', 'https://darksky.org/resources/faq/'], nasaSky] },
  { key: 'weather', name: 'Weather and viewing conditions', tab: 'overview', action: 'Open tonight’s stargazing forecast',
    relatedTopic: ['observing-plans', 'Stargazing planning guides'],
    sources: [['Open-Meteo weather forecast data', 'https://open-meteo.com/en/docs'], nasaSky] },
  { key: 'observing-plans', name: 'Stargazing planning', tab: 'planner', action: 'Open the CVAN Planner',
    relatedTopic: ['weather', 'Weather and viewing conditions'],
    sources: [nasaSky, usnoTwilight,
      ['U.S. Naval Observatory on altitude and azimuth', 'https://aa.usno.navy.mil/faq/alt_az'],
      ['Astronomical League observing log', 'https://www.astroleague.org/wp-content/uploads/2022/02/Astro-Note-C1-Log-Sheet.pdf']] },
  { key: 'photography', name: 'Night sky photography', tab: 'planner', action: 'Plan a night sky photo',
    sources: [['NASA smartphone astrophotography guide', 'https://science.nasa.gov/solar-system/skywatching/night-sky-network/astrophotography-with-your-smartphone/']] },
];

const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const articlePath = ({ slug }) => library + slug + '/';
const forecastLink = (tab) => tab === 'overview' ? '/' : '/?tab=' + tab;
const link = (href, label, className = '') =>
  '<a' + (className ? ' class="' + className + '"' : '') + ' href="' + escape(href) + '">' + escape(label) + '</a>';

async function readArticles(topic) {
  const raw = await readFile(new URL('../content/articles/' + topic.key + '.txt', import.meta.url), 'utf8');
  const shortArticles = raw.trim().split(/\r?\n/).map((line, index) => {
    const fields = line.split('|').map((field) => field.trim());
    const [slug, title, answer, details, forecast] = fields;
    if (fields.length !== 5 || fields.some((field) => !field) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      throw new Error(topic.key + ':' + (index + 1) + ' needs a URL slug, title, answer, observing details and forecast instructions.');
    }
    return { slug, title, answer, details, forecast };
  });
  return [...illustratedArticles.filter((article) => article.topic === topic.key), ...shortArticles];
}

function page({ path, title, description, breadcrumbs, heading, body, schema, photo = defaultPreview, index = false }) {
  const canonical = site + path;
  const trail = [['/', 'CVAN'], ...breadcrumbs];
  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [...trail, [path, title]].map(([url, name], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: site + url,
    })),
  };
  const metadata = JSON.stringify({
    '@context': 'https://schema.org', '@graph': [schema, breadcrumbSchema],
  }).replace(/</g, '\\u003c');
  const socialTitle = title + ' | CVAN';
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <title>' + escape(socialTitle) + '</title>',
    '  <meta name="description" content="' + escape(description) + '">',
    '  <meta name="robots" content="max-image-preview:large">',
    '  <meta name="theme-color" content="#0d1b3d">',
    '  <meta name="color-scheme" content="dark">',
    '  <link rel="canonical" href="' + canonical + '">',
    '  <link rel="icon" type="image/png" href="/favicon-32.png">',
    '  <meta property="og:type" content="' + (index ? 'website' : 'article') + '">',
    '  <meta property="og:site_name" content="CVAN">',
    '  <meta property="og:title" content="' + escape(socialTitle) + '">',
    '  <meta property="og:description" content="' + escape(description) + '">',
    '  <meta property="og:url" content="' + canonical + '">',
    '  <meta property="og:image" content="' + escape(site + photo.path) + '">',
    '  <meta property="og:image:width" content="' + photo.width + '">',
    '  <meta property="og:image:height" content="' + photo.height + '">',
    '  <meta property="og:image:alt" content="' + escape(photo.alt) + '">',
    '  <meta name="twitter:card" content="summary_large_image">',
    '  <link rel="stylesheet" href="/content.css">',
    '  <link rel="stylesheet" href="/article-library.css">',
    '  <script type="application/ld+json">' + metadata + '</script>',
    '  <script defer src="/article-library.js"></script>',
    '</head>',
    '<body>',
    '  <nav class="breadcrumbs" aria-label="Breadcrumb">' +
      trail.map(([url, name]) => link(url, name)).join(' / ') + '</nav>',
    '  <header class="library-header">',
    '    <h1>' + escape(title) + '</h1>',
    '    ' + heading,
    '  </header>',
    '  <main class="library-main">' + body + '</main>',
    '  <footer><nav class="footer-links" aria-label="CVAN">',
    '    <a href="/">Stargazing forecast</a> <a href="/articles/">Articles</a> <a href="/faq/">FAQ</a> <a href="/about/">About</a>',
    '  </nav>' + brand + '</footer>',
    '</body>',
    '</html>',
    '',
  ].join('\n');
}

function articlePage(topic, article, position, bySlug) {
  const { title, answer, details, forecast, photo, sections } = article;
  const path = articlePath(article);
  const description = answer.length <= 170 ? answer : answer.slice(0, 166).replace(/ \S*$/, '') + '…';
  const nearbyArticles = topic.articles
    .slice(position + 1)
    .concat(topic.articles.slice(0, position))
    .slice(0, 3);
  const related = (article.related ? article.related.map((slug) => bySlug.get(slug)) : nearbyArticles)
    .map((next) => link(articlePath(next), next.title));
  if (topic.guide) related.push(link(...topic.guide));
  if (topic.relatedTopic) {
    const [key, name] = topic.relatedTopic;
    related.push(link(library + '#' + key, name));
  }

  const useMoon = topic.key === 'photography' && /\bmoon(?:rise)?\b/i.test(title);
  const useAurora = topic.key === 'photography' && /northern lights/i.test(title);
  const useMilkyWay = topic.key === 'photography' && /milky way/i.test(title);
  const tab = article.tab ?? (useMoon ? 'moonsun' : useAurora ? 'aurora' : useMilkyWay ? 'milkyway' : topic.tab);
  const action = tab === topic.tab ? topic.action : topics.find((item) => item.tab === tab).action;
  const forecastAction = link(forecastLink(tab), action, 'cta');
  const sources = useMoon
    ? [['NASA lunar photography guide', 'https://science.nasa.gov/moon/photography-guide/']]
    : useAurora ? [...topic.sources, noaaOval]
    : /meteor shower/i.test(title) && topic.key === 'photography' ? [...topic.sources, meteorCalendar]
    : topic.sources;
  const sourceLinks = (article.sources ?? sources).map(([label, url]) => link(url, label));
  const photoLicense = photo?.license ? ' · ' + link(photo.license[1], photo.license[0]) : '';
  const figure = photo ? '<figure class="article-photo"><img src="' + escape(photo.path) +
    '" alt="' + escape(photo.alt) + '" width="' + photo.width + '" height="' + photo.height +
    '" decoding="async"><figcaption>' + escape(photo.caption) + ' ' +
    link(photo.source, photo.credit) + photoLicense + '</figcaption></figure>' : '';
  const articleSections = sections ?? [['What to look for', details], ['Plan your observation', forecast]];
  const content = articleSections.map(([name, paragraph]) =>
    '<section><h2>' + escape(name) + '</h2><p>' + escape(paragraph) + '</p></section>').join('\n');

  return page({
    path, title, description, photo,
    breadcrumbs: [[library, 'Stargazing articles']],
    heading: '<p class="library-lead">' + escape(answer) + '</p>' + forecastAction,
    body: '<article>' + figure + content + '</article>' +
      '<nav aria-label="Related articles"><h2>Related articles</h2><ul>' + list(related) + '</ul>' +
      '<p>' + link(library + '#' + topic.key, 'All articles on ' + topic.name.toLowerCase()) + '</p></nav>' +
      '<section><h2>Sources</h2><ul>' + list(sourceLinks) + '</ul></section>',
    schema: {
      '@type': 'Article', headline: title, description, inLanguage: 'en',
      ...(photo && { image: site + photo.path }),
      articleSection: topic.name,
      author: { '@type': 'Organization', name: brand, url: site + '/about/' },
      publisher: { '@type': 'Organization', name: brand, url: site + '/',
        logo: { '@type': 'ImageObject', url: site + '/icon-512.png' } },
      mainEntityOfPage: site + path,
    },
  });
}

function list(links) {
  return links.map((item) => '<li>' + item + '</li>').join('\n');
}

function libraryPage(groups) {
  const title = 'Stargazing articles';
  const description = 'Plan your next clear night with practical guides to the Milky Way, northern lights, comets, binoculars, telescopes, and local stargazing conditions.';
  const topicLinks = groups.map(({ key, name }) => link('#' + key, name));
  const sections = groups.map(({ key, name, articles, guide }) => {
    const entries = articles.map((article) => link(articlePath(article), article.title));
    if (guide) entries.push(link(...guide));
    return '<section id="' + key + '" data-topic><h2>' + escape(name) + '</h2>' +
      '<ul class="library-entries">' + list(entries) + '</ul></section>';
  });
  return page({
    path: library, title, description, index: true,
    breadcrumbs: [],
    heading: '<p class="library-lead">' + escape(description) + '</p>' +
      '<div id="article-search" hidden><label for="article-query">Find an article</label>' +
      '<input type="search" id="article-query" placeholder="Try Orion or northern lights">' +
      '<p id="article-results" role="status"></p></div>',
    body: '<nav aria-label="Article topics" id="article-topics"><ul class="library-topics">' +
      list(topicLinks) + '</ul></nav>' + sections.join('\n'),
    schema: { '@type': 'CollectionPage', name: title, description, url: site + library, inLanguage: 'en' },
  });
}

const dist = new URL('../dist/', import.meta.url);
const writePage = async (path, html) => {
  const dir = new URL(path.slice(1), dist);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL('index.html', dir), html);
};

const groups = await Promise.all(topics.map(async (topic) => ({ ...topic, articles: await readArticles(topic) })));
const articles = groups.flatMap(({ articles }) => articles);
const bySlug = new Map(articles.map((article) => [article.slug, article]));
if (bySlug.size !== articles.length) throw new Error('Duplicate article URL slug.');
if (new Set(articles.map(({ title }) => title.toLowerCase())).size !== articles.length) throw new Error('Duplicate article title.');
await Promise.all(illustratedArticles.map(async (article) => {
  if (!bySlug.has(article.slug) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error('Invalid topic or slug for illustrated article: ' + article.slug);
  }
  for (const slug of article.related) {
    if (!bySlug.has(slug) || slug === article.slug) throw new Error(article.slug + ': invalid related article ' + slug);
  }
  await access(new URL(article.photo.path.slice(1), dist));
}));

const sitemapPath = new URL('sitemap.xml', dist);
const sitemap = await readFile(sitemapPath, 'utf8');
if (!sitemap.includes('</urlset>')) throw new Error('Missing sitemap urlset.');
const entries = [library, ...articles.map(articlePath)].map((path) => '  <url><loc>' + site + path + '</loc></url>');

await Promise.all([
  writePage(library, libraryPage(groups)),
  ...groups.flatMap((topic) => topic.articles.map((article, index) =>
    writePage(articlePath(article), articlePage(topic, article, index, bySlug)))),
  writeFile(sitemapPath, sitemap.replace('</urlset>', entries.join('\n') + '\n</urlset>')),
]);
console.log('Built ' + articles.length + ' articles, the article library and sitemap entries.');
